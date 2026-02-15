import ErrorHandler from "../middlewares/catchAsyncError.js";
import { catchAsyncError } from "../middlewares/error.js";
import { User } from "../models/userModel.js";

export const register = catchAsyncError(async (req, res, next) => {
  try {
    const { name, email, phone, passsword, verificationMethod } = req.body;
    if (!name || !email || !phone || !passsword || !verificationMethod) {
      return next(new ErrorHandler("All fields are required.", 400));
    }
    function validatePhoneNumber(phone) {
      const phoneRegex = /^+913\d{9}$/;
      return phoneRegex.test(phone);
    }
    if (!validatePhoneNumber(phone)) {
      return next(new ErrorHandler("invalid phone number"), 400);
    }

    const existingUser = await User.findOne({
      $or: [
        {
          email,
          accountVerified: true,
        },
        {
          phone,
          accountVerified: true,
        },
      ],
      
    });
  } catch (error) {}
});
