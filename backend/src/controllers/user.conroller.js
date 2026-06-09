const ErrorHandler = require("../middlewares/error.js");
const catchAsyncError = require("../middlewares/catchAsyncError.js");
const User = require("../models/user.model.js");
const sendToken = require("../utils/jwtToken");

exports.registerUser = catchAsyncError(async (req, res, next) => {
    try {
        const { name, email, phone, password, verificationMethod } = req.body;
        if (!name || !email || !phone || !password || !verificationMethod) {
            return next(new ErrorHandler("Please enter all fields", 400));
        }
        function validatePhone(phone) {
            const re = /^+977\d{10}$/;
            return re.test(phone);
        }
        if (!validatePhone(phone)) {
            return next(new ErrorHandler("Please enter a valid phone number", 400));
        }

        const existingUser = await User.findOne({
            $or: [
                { email,
                    accountVerified: true 
                },
                { phone,
                    accountVerified: true 
                },
            ]
        });
        if (existingUser) {
            return next(new ErrorHandler("Phone or Email is already exists", 400));
        }

        const registrationAttemptsByUser = await User.find({
            $or: [
                { email, accountVerified: false },
                { phone, accountVerified: false },
            ],
        });
        if (registrationAttemptsByUser.length >= 5) {
            return next(new ErrorHandler("Too many registration attempts. Please try again later.", 429));
        }
        const user = await User.create({
            name,
            email,
            phone,
            password,
        });
       const verificationCode = await user.generateVerificationCode();
        await user.save();
        sendverificationCode(verificationMethod, verificationCode, email, phone);
        res.status(201).json({
            success: true,
            message: `Verification code sent to ${verificationMethod}`,
        });
    } catch (error) {
        next(error);
    }
});