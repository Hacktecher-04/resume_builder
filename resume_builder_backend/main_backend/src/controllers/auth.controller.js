const authService = require('../services/auth.service');
const { profileURL } = require('../services/image.service');
const { generateToken, generateRefreshToken } = require('../utils/jwt');
const redisClient = require('../config/redis');

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Lax",
};

const accessDetails = {
  ...cookieOptions,
  maxAge: 60 * 60 * 1000
}

const refreshDetails = {
  ...cookieOptions,
  maxAge: 30 * 24 * 60 * 60 * 1000
}

exports.register = async (req, res) => {
  try {
    const userData = req.body;
    const { accessToken, refreshToken } = await authService.register(userData);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);
    
    return res.status(201).json({ message: 'User registered successfully', accessToken, refreshToken });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const userData = req.body;
    const { accessToken, refreshToken } = await authService.login(userData);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);
    return res.status(200).json({ message: 'User login successful', accessToken, refreshToken });
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const cacheKey = `profile:${userId}`;
    const cachedProfile = await redisClient.get(cacheKey);
    if (cachedProfile) {
      return res.status(200).json(JSON.parse(cachedProfile));
    }
    const result = await authService.getProfile(userId);
    if (!result) {
      throw new Error('Profile not found');
    }
    await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 900);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const userData = req.body;
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No profile picture uploaded.' });
    }
    const profileBuffer = req.file.buffer;
    const profilePicture = await profileURL(userId, profileBuffer);
    const result = await authService.updateProfile(userId, userData, profilePicture.url);

    const cacheKey = `profile:${userId}`;
    await redisClient.del(cacheKey);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;
    const result = await authService.changePassword(userId, currentPassword, newPassword);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await authService.verifyEmail(email);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.sendotp = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await authService.sendotp(email);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const result = await authService.verifyOtp(email, otp);
    res.cookie("accessToken", result.accessToken, accessDetails);
    return res.status(200).json({ message: 'OTP verified', accessToken: result.accessToken });
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

exports.resetpassword = async (req, res) => {
  try {
    const email = req.user.email;
    const { newPassword } = req.body;
    const result = await authService.resetPassword(email, newPassword);
    res.clearCookie('accessToken', cookieOptions);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const userId = req.user.id;
    const { accessToken, refreshToken } = await authService.refreshToken(userId);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);
    return res.status(200).json({ message: 'Token refreshed successfully', accessToken, refreshToken });
  } catch (error) {
    return res.status(403).json({ success: false, message: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie('accessToken', cookieOptions);
    res.clearCookie('refreshToken', cookieOptions);

    return res.status(200).json({ success: true, message: 'Logout successful' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Logout failed' });
  }
};

exports.profileDelete = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await authService.profileDelete(userId);

    const cacheKey = `profile:${userId}`;
    await redisClient.del(cacheKey);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

exports.sendToken = (req, res) => {

  const accessToken = generateToken(req.user._id);
  const refreshToken = generateRefreshToken(req.user._id);
  
  res.redirect(`http://localhost:3000/auth/callback?token=${accessToken}&refreshToken=${refreshToken}`);

};
