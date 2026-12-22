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
  const { username, email, fullname, password } = req.body;
  const avatar = req.file?.filename;
  if (!username) {
    throw new apiError(400, "username is required");
  }

  if (!email || !fullname) {
    throw new apiError(400, "email and fullname both required");
  }

  if (!password) {
    throw new apiError(400, " password both are required");
  }

  if (!avatar) {
    throw new apiError(400, "avatar is required");
  }

  const otp = otpGenerator
    .generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
      lowerCaseAlphabets: false,
    })
    .toString();

  if (!otp) {
    throw new apiError(500, "something went wrong while creating the otp");
  }

  const tempUser = await Temporary.create({
    username,
    email,
    fullname,
    password,
    avatar,
  });
  if (!tempUser) {
    throw new apiError(
      500,
      "something went wrong while creating temporary user",
    );
  }

  const userotp = await Otp.create({
    user: tempUser._id,
    email,
    otpHash: otp,
    attemps: 0,
    isUsed: false,
  });

  if (!userotp) {
    throw new apiError(500, "something went wrong while creating otp");
  }

  const userEmail = await sendEmail(email, otp);

  if (!userEmail) {
    throw new apiError(400, "email not sent");
  }

  return res
    .status(200)
    .json(new apiResponse("email sent sucessfully",200,email));
});

const login = asyncHandeler(async (req, res) => {
  const { username, password } = req.body;
  console.log(username);
  console.log(req.body);

  if (!username || !password) {
    throw new apiError(400, "username and password are required");
  }

  const user = await User.findOne({ username });

  const { accessToken, refreshToken } = await generateRefreshAndAccessTokens(
    user._id,
  );

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new apiError(401, "password is incorrect ");
  }

  if (!refreshToken || !accessToken) {
    throw new apiError(500, "something went wrong while creating the tokens");
  }
  const loggedUser = await User.findByIdAndUpdate(
    user._id,
    {
      $set: {
        refreshToken: refreshToken,
      },
    },
    {
      new: true,
    },
  ).select("-password -refreshToken");

  const options = {
    httpOnly: true,
    secure: true,
  };
console.log(loggedUser)
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse("user logged in sucessfully", 200, loggedUser));
});

const logout = asyncHandeler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user._id, {
    $set: {
      refreshToken: 1,
    },
  });

  if (!user) {
    throw new apiError(404, "user not found");
  }

  const options = {
    httpOnly: true,
    secure: true,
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
