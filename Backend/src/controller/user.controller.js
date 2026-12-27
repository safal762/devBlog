import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import otpGenerator from "otp-generator";
import { Otp } from "../models/opt.model.js";
import { Temporary } from "../models/temporyUser.js";
import { sendEmail } from "../utils/sendEmail.js";
import jwt from "jsonwebtoken";


const generateRefreshAndAccessTokens = async (userId) => {
  const user = await User.findById(userId);
  const accessToken = user.generateAccessTokens();

  const refreshToken = user.generateRefreshTokens();

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return {
    accessToken,
    refreshToken,
  };
};

const resendOtp = asyncHandeler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    throw new apiError(400, "email not found");
  }
  const tempUser = await Temporary.findOne({ email });

  if (!tempUser) {
    throw new apiError(400, "temp user not found");
  }
  const otp = otpGenerator
    .generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
      lowerCaseAlphabets: false,
    })
    .toString();
  const user = await Otp.findOne({ email });
  user.otpHash = otp;
  await user.save({ validateBeforeSave: false }); // we need to do save or create otherwise the pre middleware doesnt work
  if (!user) {
    await Otp.findOneAndUpdate(userotp._id, {
      $inc: {
        attemps: 1,
      },
    });
    throw new apiError(404, "user otp not found");
  }
  const userEmail = await sendEmail(email, otp);
  if (!userEmail) {
    throw new apiError(400, "email not sent");
  }

  return res
    .status(200)
    .json(new apiError("email sent sucessfully", 200, email));
});


const registerUser = asyncHandeler(async (req, res) => {
  console.log("1. Register controller started");

  const { username, email, fullname, password } = req.body;
  const avatar = req.file?.filename;

  console.log("2. Request data received");
  console.log("Avatar received:", avatar ? "YES" : "NO");

  if (!username || !email || !fullname || !password) {
    throw new apiError(400, "All fields are required");
  }

  // Check whether user already exists
  const existingUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existingUser) {
    throw new apiError(409, "Username or email already exists");
  }

  // Check temporary user BEFORE creating a new one
  const existingTempUser = await Temporary.findOne({
    $or: [{ username }, { email }],
  });

  if (existingTempUser) {
    throw new apiError(
      409,
      "Username or email already registered for OTP verification"
    );
  }

  console.log("3. Creating temporary user");

  // Create temporary user
  const tempUser = await Temporary.create({
    username,
    email,
    fullname,
    password,
    avatar,
  });

  console.log("4. Temporary user created");

  // Generate OTP
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    specialChars: false,
    lowerCaseAlphabets: false,
  });

  console.log("5. OTP generated");

  // Create OTP document
  const otpData = await Otp.create({
    user: tempUser._id,
    email,
    otpHash: otp,
  });

  console.log("6. OTP document created");

  if (!otpData) {
    throw new apiError(500, "Failed to create OTP");
  }

  // Send OTP email
  const userEmail = await sendEmail(email, otp);

  console.log("7. OTP email sent");

  if (!userEmail) {
    throw new apiError(500, "Failed to send OTP email");
  }

  return res.status(200).json(
    new apiResponse(
      "OTP sent successfully. Please verify your email.",
      200,
      { email }
    )
  );
});


const login = asyncHandeler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new apiError(400, "username and password are required");
  }

  const user = await User.findOne({ username });

  if (!user) {
    throw new apiError(404, "user not found");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new apiError(401, "password is incorrect");
  }

  const { accessToken, refreshToken } =
    await generateRefreshAndAccessTokens(user._id);

  const loggedUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new apiResponse("user logged in successfully", 200, loggedUser)
    );
});

const logout = asyncHandeler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user._id, {
    $unset: {
      refreshToken: 1,
    },
  });

  if (!user) {
    throw new apiError(404, "user not found");
  }

  const options = {
    httpOnly: true,
    secure: true,
      sameSite: "none",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new apiResponse("user loggedout sucessfully", 200, {}));
});

const getCurrentUser = asyncHandeler(async (req, res) => {
  const user = await User.findById(req.user._id).select(
    "-password -refreshToken",
  );

  if (!user) {
    throw new apiError(401, "user not found");
  }

  return res
    .status(200)
    .json(new apiResponse("fetched current user sucessfully", 200, user));
});

const changePassword = asyncHandeler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    throw new apiError(400, "both old and new password are required");
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    throw new apiError(404, "no user found");
  }

  if (!(user.password === oldPassword)) {
    throw new apiError(401, "old password dont match");
  }

  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new apiResponse("password updated sucessfully", 200, {}));
});

const updateUserData = asyncHandeler(async (req, res) => {
  const { fullname, email } = req.body;

  if (!fullname || !email) {
    throw new apiError(400, "required both fullname and email");
  }

  const user = await User.findByIdAndUpdate(req.user._id, {
    $set: {
      fullname,
      email,
    },
  });

  if (!user) {
    throw new apiError(404, "user not found");
  }

  return res.status(200).json("updated user data sucessfully", 200, user);
});

const tokens = asyncHandeler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;

  if (!token) {
    throw new apiError(400, "no tokens found");
  }

  const data = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

  if (!data) {
    throw new apiError(500, "data was not decoded");
  }

  const user = await User.findById(data._id);

  if (!user) {
    throw new apiError(404, "no use found");
  }

  if (!(user.refreshToken === token)) {
    throw new apiError(400, "Invalid refresh token");
  }

  const { accessToken, refreshToken } = await generateRefreshAndAccessTokens(
    user._id,
  );

  if (!accessToken || !refreshToken) {
    throw new apiError(500, "something went wrong while regenerating tokens ");
  }
  const options = {
    httpOnly: true,
    secure: true,
      sameSite: "none",
  };
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse("updated tokens sucessfully", 200,{
      user,
      accessToken,
      refreshToken
    }));
});

export {
  registerUser,
  login,
  resendOtp,
  generateRefreshAndAccessTokens,
  getCurrentUser,
  logout,
  changePassword,
  updateUserData,
  tokens,
};
