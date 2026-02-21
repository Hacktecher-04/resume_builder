import express from "express"
import {
  authRegister,
  authLogin,
  authGetProfile,
  authGetData,
  authUpdateProfile,
  authChangePassword,
  authVerifyEmail,
  authSendOtp,
  authSendToken,
  authVerifyOtp,
  authResetPassword,
  authRefreshToken,
  authLogout,
  authProfileDelete,
}
  from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js"
import multer from "multer";
import passport from "passport";
import rateLimit from "express-rate-limit";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many attempts from this IP, please try again after 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/register', authLimiter, authRegister);
router.post('/login', authLimiter, authLogin);
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback", passport.authenticate("google", { session: false }), authSendToken);
router.get('/profile', authMiddleware.protect, authGetProfile);
router.get('/get-data', authMiddleware.protect, authGetData);
router.put('/profile', upload.single('profilePicture'), authMiddleware.protect, authUpdateProfile);
router.post('/change-password', authMiddleware.protect, authChangePassword)
router.post('/email/check', authVerifyEmail)
router.post('/send-otp', authLimiter, authSendOtp)
router.post('/verify-otp', authLimiter, authVerifyOtp)
router.post('/reset-password', authLimiter, authMiddleware.protect, authResetPassword)
router.get('/refresh-token', authMiddleware.refreshToken, authRefreshToken)
router.get('/logout', authMiddleware.protect, authLogout)
router.delete('/delete-account', authMiddleware.protect, authProfileDelete)

export default router