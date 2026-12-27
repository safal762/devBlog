import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { Otp } from "../models/opt.model.js";
import { Temporary } from "../models/temporyUser.js";
import { generateRefreshAndAccessTokens } from "./user.controller.js";

const checkOtp = asyncHandeler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new apiError(400, "email and otp both required");
  }
  const retriveTempUser = await Temporary.findOne({ email });

  if (!retriveTempUser) {
    throw new apiError(404, "temp user not found");
  }

  const findUserOtp = await Otp.findOne({ email });
  if (!findUserOtp) {
    throw new apiError(404, "user otp not found");
  }
  const isOtpCorrect = await findUserOtp.isOtpCorrect(otp);

  if (!isOtpCorrect) {
    await Otp.findOneAndUpdate(
      { email },
      {
        $inc: {
          attemps: 1,
        },
      },
    );

    throw new apiError(401, "incorrect otp");
  }

  const selecteduser = await User.create({
    username: retriveTempUser.username,
    email: retriveTempUser.email,
    fullname: retriveTempUser.fullname,
    password: retriveTempUser.password,
    avatar: retriveTempUser.avatar,
    isVerified: true,
  });

  if (!selecteduser) {
    throw new apiError(404, "user not found");
  }

  const { accessToken, refreshToken } = await generateRefreshAndAccessTokens(
    selecteduser._id,
  );
  if (!accessToken || !refreshToken) {
    throw new apiError(500, "something went wrong while creating the tokens");
  }
  await retriveTempUser.deleteOne();
  await findUserOtp.deleteOne();

  const options = {
    httpOnly: true,
    secure: true,
      sameSite: "none",
  };
  const user = await User.findById(selecteduser._id).select(
    "-password -refreshtoken",
  );

  return res
    .status(200)
   .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse("register user sucessfully", 200, user));
});

export { checkOtp };
