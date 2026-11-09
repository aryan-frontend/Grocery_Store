import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import UserModel from '../models/user.model.js';
import sendEmailFun from '../config/sendEmail.js'
import VerificationEmail from '../utils/verifyEmailTemplate.js'

export async function registerUserController(request, response) {
    try {
        let user;

        const { name, email, password } = request.body;

        if (!name || !email || !password) {
            console.log(name, email, password);
            return response.status(400).json({
                message: "provide name email and password",
                error: true,
                success: false
            });
        }

        user = await UserModel.findOne({ email });

        if (user) {
            return response.json({
                message: "User already registered with this email",
                error: true,
                success: false
            });
        }

        const verifyCode = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        const salt = await bcryptjs.genSalt(10);

        const hashPassword = await bcryptjs.hash(password, salt);

        user = new UserModel({
            email: email,
            password: hashPassword,
            name: name,
            otp: verifyCode,
            otpExpires: Date.now() + 600000
        });

        await user.save();

        await sendEmailFun({
            sendTo: email,
            subject: "Verify email from BroBazaar",
            text: "",
            html: VerificationEmail(name, verifyCode)
        });

        const token = jwt.sign(
            { email: user?.email, id: user?._id },
            process.env.JSON_WEB_TOKEN_SECRET_KEY
        );

        return response.status(200).json({
            success: true,
            error: false,
            message: "User registered successfully! Please verify your email",
            token: token
        });


    } catch (error) {
        return response.status(500).json({
            success: false,
            error: true,
            message: error.message || error,
        });
    }
}

export async function verifyEmailController(request, response) {
    try {
        const { email, otp } = request.body;
        console.log(email, otp);

        const user = await UserModel.findOne({ email: email });

        if (!user) {
            return response.status(400).json({
                message: "User not found",
                error: true,
                success: false
            });
        }

        const isCodeValid = user.otp === otp;
        const isNotExpired = user.otpExpires > Date.now();

        if (isCodeValid && isNotExpired) {
            user.verify_Email = true;
            user.otp = null;
            user.otpExpires = null;

            await user.save();

            return response.status(200).json({
                message: "Email verified",
                error: false,
                success: true
            });
        }
        else if (!isCodeValid) {
            return response.status(400).json({
                message: "Invalid OTP",
                error: true,
                success: false
            });
        }
        else {
            return response.status(400).json({
                message: "OTP Expired",
                error: true,
                success: false
            });
        }

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
}