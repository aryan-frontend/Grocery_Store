import { Router } from 'express';
import { authWithGoogleAdmin, changePasswordAdminController, forgotPasswordAdminController, loginAdminController, logoutAdminController, registerAdminController, resendOtpAdminController, verifyEmailAdminController, verifyForgotPasswordAdminOTP } from '../controllers/admin.controller.js';

const adminRouter = Router();

adminRouter.post('/register', registerAdminController);
adminRouter.post('/verifyEmail', verifyEmailAdminController);
adminRouter.post('/login', loginAdminController);
adminRouter.get('/logout', logoutAdminController);
adminRouter.post('/forgot-password', forgotPasswordAdminController);
adminRouter.post('/verify-forgot-password-otp', verifyForgotPasswordAdminOTP);
adminRouter.post('/forgot-password/change-password', changePasswordAdminController);
adminRouter.post("/resend-otp", resendOtpAdminController);
adminRouter.post("/authWithGoogle", authWithGoogleAdmin);


export default adminRouter;