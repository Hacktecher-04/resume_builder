const express = require('express')
const authController = require('../controllers/auth.controller');
const {protect, refreshToken} = require('../middlewares/auth.middleware')
const multer = require('multer')
const passport = require("passport");
const rateLimit = require('express-rate-limit');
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


router.post('/register', authLimiter, authController.register);
router.post('/login', authLimiter, authController.login);
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback", passport.authenticate("google", { session: false }), authController.sendToken);
router.get('/profile',protect, authController.getProfile);
router.put('/profile', upload.single('profilePicture'), protect, authController.updateProfile);
router.post('/change-password', protect, authController.changePassword)
router.post('/email/check', authController.verifyEmail)
router.post('/send-otp', authLimiter, authController.sendotp)
router.post('/verify-otp', authLimiter, authController.verifyOtp)
router.post('/reset-password', authLimiter,protect, authController.resetpassword) 
router.get('/refresh-token',refreshToken, authController.refreshToken)
router.get('/logout',protect, authController.logout)
router.delete('/delete-account', protect, authController.profileDelete)

module.exports = router