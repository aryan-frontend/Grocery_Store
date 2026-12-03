import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import UserModel from '../models/user.model.js';
import sendEmailFun from '../config/sendEmail.js'
import VerificationEmail from '../utils/verifyEmailTemplate.js'
import { generateRefreshToken } from '../utils/generateRefreshToken.js'
import { generateAccessToken } from '../utils/generateAccessToken.js'

// register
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

// verify email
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

// login
export async function loginUserController(request, response) {
    try {
        const { email, password } = request.body;

        // Find user by email
        const user = await UserModel.findOne({ email: email });

        // Check if user exists
        if (!user) {
            return response.status(400).json({
                message: "User not register",
                error: true,
                success: false
            });
        }

        // Check user status
        if (user.status !== "Active") {
            return response.status(400).json({
                message: "Contact to admin",
                error: true,
                success: false
            });
        }

        // Check email verification
        if (user?.verify_Email !== true) {
            return response.status(400).json({
                message: "Your email is not verify yet please verify your email address",
                error: true,
                success: false
            });
        }

        // Compare password
        const checkPassword = await bcryptjs.compare(
            password,
            user.password
        );

        if (!checkPassword) {
            return response.status(400).json({
                message: "Check your password",
                error: true,
                success: false
            });
        }

        // Generate access and refresh tokens
        const accessToken = await generateAccessToken(user?._id);
        const refreshToken = await generateRefreshToken(user?._id);

        // Update last login date
        const updateUser = await UserModel.findByIdAndUpdate(
            user?._id,
            {
                last_login_date: new Date()
            }
        );

        // Cookie options
        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        };

        // Set cookies
        response.cookie("accessToken", accessToken, cookiesOption);
        response.cookie("refreshToken", refreshToken, cookiesOption);

        // Send response
        return response.json({
            message: "Login successfully",
            error: false,
            success: true,
            data: {
                accessToken,
                refreshToken,
                userEmail: user?.email,
                userName: user?.name
            }
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
}

// logout
export async function logoutController(request, response) {
    try {
        const userId = request?.userId;

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        };

        // Clear access and refresh token cookies
        response.clearCookie("accessToken", cookiesOption);
        response.clearCookie("refreshToken", cookiesOption);

        // Remove refresh token from database
        const removeRefreshToken = await UserModel.findByIdAndUpdate(
            userId,
            {
                refreshToken: ""
            }
        );

        // Send response
        return response.json({
            message: "Logout Successfully",
            error: false,
            success: true
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
}

// forgot password
export async function forgotPasswordController(request, response) {
    try {
        const { email } = request.body;

        const user = await UserModel.findOne({ email: email });

        if (!user) {
            return response.status(400).json({
                message: "User not available",
                error: true,
                success: false
            });
        }
        else {
            const verifyCode = Math.floor(
                100000 + Math.random() * 900000
            ).toString();

            user.otp = verifyCode;
            user.otpExpires = Date.now() + 600000;

            await user.save();

            await sendEmailFun({
                sendTo: email,
                subject: "Verify OTP from Brobazaar",
                text: "",
                html: VerificationEmail(user.name, verifyCode)
            });

            return response.json({
                message: "Check your email",
                error: false,
                success: true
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

// verify forgot password OTP
export async function verifyForgotPasswordOTP(request, response) {
    try {
        const { email, otp } = request.body;

        const user = await UserModel.findOne({ email: email });

        if (!user) {
            return response.status(400).json({
                message: "User not found with this email",
                error: true,
                success: false
            });
        }

        if (!email || !otp) {
            return response.status(400).json({
                message: "Provide required fields email, otp",
                error: true,
                success: false
            });
        }

        if (otp !== user.otp) {
            return response.status(400).json({
                message: "Invalid OTP",
                error: true,
                success: false
            });
        }

        const currentTime = new Date();

        if (user.otpExpires < currentTime) {
            return response.status(400).json({
                message: "OTP is expired",
                error: true,
                success: false
            });
        }

        user.otp = "";
        user.otpExpires = null;

        await user.save();

        return response.status(200).json({
            message: "Verify OTP successfully",
            error: false,
            success: true
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
}

// change password
export async function changePasswordController(request, response) {
    try {
        const { email, newPassword, confirmPassword } = request.body;

        if (!email || !newPassword || !confirmPassword) {
            return response.status(400).json({
                error: true,
                success: false,
                message: "Provide required fields email, newPassword, confirmPassword"
            });
        }

        const user = await UserModel.findOne({ email });

        if (!user) {
            return response.status(400).json({
                message: "Email is not available",
                error: true,
                success: false
            });
        }

        if (newPassword !== confirmPassword) {
            return response.status(400).json({
                message: "newPassword and confirmPassword must be same.",
                error: true,
                success: false
            });
        }

        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(confirmPassword, salt);

        user.password = hashPassword;
        user.signUpWithGoogle = false;

        await user.save();

        return response.status(200).json({
            message: "Password updated successfully",
            error: false,
            success: true
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
}

// Resend OTP
export async function resendOtpController(request, response) {

    const { email } = request.body;
    let user;

    user = await UserModel.findOne({ email: email });

    if (!user) {
        return response.json({
            message: "User not Registered with this email",
            error: true,
            success: false
        });
    }

    const verifyCode = Math.floor(
        100000 + Math.random() * 900000
    ).toString();

    user.otp = verifyCode;
    user.otpExpires = Date.now() + 120000;

    // Send verification email
    await sendEmailFun({
        sendTo: email,
        subject: "Verify email from Ecommerce App",
        text: "",
        html: VerificationEmail(user?.name, verifyCode)
    });

    await user.save();

    return response.status(200).json({
        success: true,
        error: false,
        message: "OTP send successfully"
    });
}

// Sign in with google
// export async function authWithGoogle(request, response) {

//     const { name, email, avatar, mobile} = request.body;

//     try {
//         const existUser = await UserModel.findOne({ email: email });

//         if (!existUser) {

//             const user = await UserModel.create({
//                 name: name,
//                 mobile: mobile,
//                 email: email,
//                 password: "null",
//                 avatar: avatar,
//                 verify_Email: true,
//                 signUpWithGoogle: true
//             });

//             await user.save();

//             const accessToken = await generateAccessToken(user?._id);
//             const refreshToken = await generateRefreshToken(user?._id);

//             await UserModel.findByIdAndUpdate(user?._id, {
//                 last_login_date: new Date()
//             });

//             const cookiesOption = {
//                 httpOnly: true,
//                 secure: true,
//                 sameSite: "none"
//             };

//             response.cookie("accessToken", accessToken, cookiesOption);
//             response.cookie("refreshToken", refreshToken,cookiesOption);

//             return response.json({
//                 message: "Login successfully",
//                 error: false,
//                 success: true,
//                 data: {
//                     accessToken,
//                     refreshToken,
//                     userEmail: user?.email,
//                     userName: user?.name
//                 }
//             });

//         } else {
//             const accessToken = await generateAccessToken(existUser?._id);
//             const refreshToken = await generateRefreshToken(existUser?._id);

//             await UserModel.findByIdAndUpdate(existUser?._id, {
//                 last_login_date: new Date()
//             });

//             const cookiesOption = {
//                 httpOnly: true,
//                 secure: true,
//                 sameSite: "none"
//             };

//             response.cookie("accessToken",accessToken,cookiesOption);
//             response.cookie("refreshToken", refreshToken,cookiesOption);

//             return response.json({
//                 message: "Login successfully",
//                 error: false,
//                 success: true,
//                 data: {
//                     accessToken,
//                     refreshToken,
//                     userEmail: existUser?.email,
//                     userName: existUser?.name
//                 }
//             });
//         }
//     } catch (error) {

//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         });
//     }
// }


export async function authWithGoogle(request, response) {
    try {
        const { name, email, avatar, mobile } = request.body;

        if (!email) {
            return response.status(400).json({
                message: "Google email is required",
                success: false,
                error: true
            });
        }

        let user = await UserModel.findOne({ email });

        if (!user) {
            user = await UserModel.create({
                name,
                email,
                mobile: mobile || "",
                password: null,
                avatar,
                verify_Email: true,
                signUpWithGoogle: true
            });
        }

        const accessToken = await generateAccessToken(user._id);
        const refreshToken = await generateRefreshToken(user._id);

        await UserModel.findByIdAndUpdate(user._id, {
            last_login_date: new Date()
        });

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        };

        response.cookie("accessToken", accessToken, cookiesOption);
        response.cookie("refreshToken", refreshToken, cookiesOption);

        return response.status(200).json({
            message: "Login successfully",
            success: true,
            error: false,
            data: {
                accessToken,
                refreshToken,
                userEmail: user.email,
                userName: user.name
            }
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message,
            success: false,
            error: true
        });
    }
}
