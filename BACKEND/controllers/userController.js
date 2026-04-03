import { ErrorHandler } from "../middlewares/error.js";

import { catchAsyncError } from "../middlewares/catchAsyncError.js";

import User from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";

import sendOtp from "../utils/sendOtp.js";

import sendToken from "../utils/sendToken.js";

import crypto from "crypto";

export const register = catchAsyncError(async (req, res, next) => {
  try {
    const { name, email, phone, password, verificationMethod } = req.body;

    if (!name || !email || !phone || !password || !verificationMethod) {
      return next(new ErrorHandler("All fields are required!", 400));
    }

    function validatePhoneNumber(phone) {
      const phoneRegex = /^\+91[6-9]\d{9}$/; // india phoneregix code
      return phoneRegex.test(phone);
    }

    if (!validatePhoneNumber(phone)) {
      return next(new ErrorHandler("Invalid phone number.", 400));
    }

  

    const emailExists = await User.findOne({
      email,
      accountVerified: true,
    });

    if (emailExists) {
      return next(
        new ErrorHandler("email is already used , try different one!", 400),
      );
    }

    const phoneExists = await User.findOne({
      phone,
      accountVerified: true,
    });

    if (phoneExists) {
      return next(
        new ErrorHandler("phone is already used, try different one!", 400),
      );
    }

    const registrationAttemptByUser = await User.find({
      $or: [
        { email, accountVerified: false },
        { phone, accountVerified: false },
      ],
    });

    if (registrationAttemptByUser.length >= 3) {
      return next(
        new ErrorHandler("You have exceeded the maximum no. of attempts", 400),
      );
    }

    const userData = { name, email, phone, password };
    const user = await User.create(userData);
    const verificationCode = await user.generateVerificationCode();
    await user.save();
    const response = await sendVerificationCode(
      verificationMethod,
      verificationCode,
      name,
      email,
      phone,
    );

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

async function sendVerificationCode(
  verificationMethod,
  verificationCode,
  name,
  email,
  phone,
) {
  try {
    if (verificationMethod === "email") {
      const message = generateEmailTemplate(verificationCode);
      const response = await sendEmail({
        email,
        subject: "Your verification Code",
        message,
      });

      return response;
    }

    if (verificationMethod === "phone") {
      const message = `Your verification code is ${verificationCode}`;
      const response = await sendOtp(phone, message);
      console.log("otp sent");

      return response;
    }
  } catch (err) {
    console.log("that part runs!");
    throw new ErrorHandler(err.message, 500);
  }
}

function generateEmailTemplate(verificationCode) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #f9f9f9;">
      <h2 style="color: #4CAF50; text-align: center;">Verification Code</h2>
      <p style="font-size: 16px; color: #333;">Dear User,</p>
      <p style="font-size: 16px; color: #333;">Your verification code is:</p>
      <div style="text-align: center; margin: 20px 0;">
        <span style="display: inline-block; font-size: 24px; font-weight: bold; color: #4CAF50; padding: 10px 20px; border: 1px solid #4CAF50; border-radius: 5px; background-color: #e8f5e9;">
          ${verificationCode}
        </span>
      </div>
      <p style="font-size: 16px; color: #333;">Please use this code to verify your email address. The code will expire in 10 minutes.</p>
      <p style="font-size: 16px; color: #333;">If you did not request this, please ignore this email.</p>
      <footer style="margin-top: 20px; text-align: center; font-size: 14px; color: #999;">
        <p>Thank you,<br>Your Company Team</p>
        <p style="font-size: 12px; color: #aaa;">This is an automated message. Please do not reply to this email.</p>
      </footer>
    </div>
  `;
}

export const verifyOtp = catchAsyncError(async (req, res, next) => {
  const { email, phone, otp } = req.body;

  function validatePhoneNumber(phone) {
    const phoneRegex = /^\+91[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  }

  if (!validatePhoneNumber(phone)) {
    return next(new ErrorHandler("Invalid phone number!", 400));
  }

  try {
    console.log("test 1 passed!");
    const userAllEntries = await User.find({
      $or: [
        { email, accountVerified: false },
        { phone, accountVerified: false },
      ],
    }).sort({ createdAt: -1 });

    console.log("test 2 passed!");
    if (userAllEntries.length === 0) {
      return next(new ErrorHandler("User not found", 404));
    }
    let user;
    if (userAllEntries.length > 1) {
      user = userAllEntries[0];
      await User.deleteMany({
        _id: { $ne: user._id },
        $or: [
          { phone, accountVerified: false },
          { email, accountVerified: false },
        ],
      });
    } else {
      user = userAllEntries[0];
    }
    console.log(user);
    console.log("test 3 passed!");
    if (user.verificationCode !== Number(otp)) {
      return next(new ErrorHandler("Invalid OTP.", 400));
    }
    console.log("test 4 passed!");
    const verificationCodeExpireTime = new Date(
      user.verificationCodeExpire,
    ).getTime();
    const currentTime = Date.now();

    if (currentTime > verificationCodeExpireTime) {
      return next(new ErrorHandler("OTP Expired.", 400));
    }
    console.log("test 5 passed!");
    user.accountVerified = true;
    user.verificationCode = null;
    user.verificationCodeExpire = null;
    await user.save({ validateModifiedOnly: true });
    sendToken(user, 200, "Account Verified.", res);
    console.log("test 6 passed!");
  } catch (error) {
    console.log("Error: ", error);
    return next(new ErrorHandler("Internal Server Error.", 500));
  }
});

export const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email) {
    return next(new ErrorHandler("please provide email!", 400));
  }

  if (!password) {
    return next(new ErrorHandler("please provide password!", 400));
  }

  const user = await User.findOne({ email, accountVerified: true }).select(
    "+password",
  );

  if (!user) {
    return next(new ErrorHandler("email not found!", 404));
  }

  const isPasswordMatched = user.comparePassword(password);
  if (!isPasswordMatched) {
    return next(new ErrorHandler("password not matched!", 400));
  }

  sendToken(user, 200, "user logged in successfully!", res);
});

export const logout = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("token", "", { expires: new Date(Date.now()), httpOnly: true })
    .json({
      success: true,
      message: "logged out successfully!",
    });
});

export const getUser = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const forgotPassword = catchAsyncError(async (req, res, next) => {
  const { email } = req.body;
  console.log(email);
  if (!email) {
    return next(new ErrorHandler("please provide email!", 400));
  }

  const user = await User.findOne({ email, accountVerified: true });

  if (!user) {
    return next(new ErrorHandler("user not found!", 404));
  }

  const resetPasswordToken = user.generateResetPasswordToken();
  console.log("passed  the function!");

  await user.save({ validateBeforeSave: false });

  const resetPasswordUrl = `${process.env.FRONTEND_URL}/password/reset/${resetPasswordToken}`;

  const message = `your Reset Password Token is:- \n\n ${resetPasswordUrl} \n\n If you have not requested this email then please ignore it.`;
  try {
    await sendEmail({
      email,
      subject: "MERN AUTHENTICATION APP RESET PASSWORD",
      message,
    });

    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully!`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(
      new ErrorHandler(
        error.message ? error.message : "Cannot sent reset password token.",
        500,
      ),
    );
  }
});

export const resetPassword = catchAsyncError(async (req, res, next) => {
  console.log("reached here!");
  const { token } = req.params;

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return next(
      new ErrorHandler(
        "Reset password token is invalid or has been expired!",
        400,
      ),
    );
  }

  if (req.body.password !== req.body.confirmPassword) {
    return next(
      new ErrorHandler("Password & confirm password do not match.", 400),
    );
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendToken(user, 200, "Reset password successfully!", res);

  
});
