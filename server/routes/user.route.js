import { Router } from 'express';
import { changePasswordController, forgotPasswordController, loginUserController, logoutController, registerUserController, resendOtpController, verifyEmailController, verifyForgotPasswordOTP } from '../controllers/user.controller.js';
import auth from '../middlewares/auth.js';

const userRouter = Router();

userRouter.post('/register', registerUserController);
userRouter.post('/verifyEmail', verifyEmailController);
userRouter.post('/login', loginUserController);
userRouter.get('/logout', logoutController);
userRouter.post('/forgot-password', forgotPasswordController);
userRouter.post('/verify-forgot-password-otp', verifyForgotPasswordOTP);
userRouter.post('/forgot-password/change-password', changePasswordController);
userRouter.post("/resend-otp", resendOtpController);

export default userRouter;