import {
  register,
  login,
  getProfile,
  getData,
  updateProfile,
  changePassword,
  verifyEmail,
  sendotp,
  verifyOtp,
  resetPassword,
  refreshToken,
  profileDelete,
} from '../services/auth.service.js';
import { profileURL } from '../services/image.service.js';
import { generateToken, generateRefreshToken } from '../utils/jwt.js';
import redisClient from '../config/redis.js';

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

export const authRegister = async (req, res) => {
  try {
    const userData = req.body;
    const { accessToken, refreshToken } = await register(userData);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);

    return res.status(201).json({ message: 'User registered successfully', accessToken, refreshToken });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authLogin = async (req, res) => {
  try {
    const userData = req.body;
    const { accessToken, refreshToken } = await login(userData);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);
    return res.status(200).json({ message: 'User login successful', accessToken, refreshToken });
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

export const authGetProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const cacheKey = `profile:${userId}`;
    const cachedProfile = await redisClient.get(cacheKey);
    if (cachedProfile) {
      return res.status(200).json(JSON.parse(cachedProfile));
    }
    const result = await getProfile(userId);
    if (!result) {
      throw new Error('Profile not found');
    }
    await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 900);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const authGetData = async (req, res) => {
  try {
    const userId = req.user.id;
    const cacheKey = `data:${userId}`;
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return res.status(200).json(JSON.parse(cachedData));
    }
    const result = await getData(userId);
    if (!result) {
      throw new Error('Data not found');
    }
    await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 900);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const authUpdateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const userData = req.body;
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No profile picture uploaded.' });
    }
    const profileBuffer = req.file.buffer;
    const profilePicture = await profileURL(userId, profileBuffer);
    const result = await updateProfile(userId, userData, profilePicture.url);

    const cacheKey = `profile:${userId}`;
    await redisClient.del(cacheKey);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authChangePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;
    const result = await changePassword(userId, currentPassword, newPassword);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authVerifyEmail = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await verifyEmail(email);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authSendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await sendotp(email);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authVerifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const result = await verifyOtp(email, otp);
    res.cookie("accessToken", result.accessToken, accessDetails);
    return res.status(200).json({ message: 'OTP verified', accessToken: result.accessToken });
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

export const authResetPassword = async (req, res) => {
  try {
    const email = req.user.email;
    const { newPassword } = req.body;
    const result = await resetPassword(email, newPassword);
    res.clearCookie('accessToken', cookieOptions);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authRefreshToken = async (req, res) => {
  try {
    const userId = req.user.id;
    const { accessToken, refreshToken } = await refreshToken(userId);
    res.cookie("accessToken", accessToken, accessDetails);
    res.cookie("refreshToken", refreshToken, refreshDetails);
    return res.status(200).json({ message: 'Token refreshed successfully', accessToken, refreshToken });
  } catch (error) {
    return res.status(403).json({ success: false, message: error.message });
  }
};

export const authLogout = async (req, res) => {
  try {
    res.clearCookie('accessToken', cookieOptions);
    res.clearCookie('refreshToken', cookieOptions);

    return res.status(200).json({ success: true, message: 'Logout successful' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Logout failed' });
  }
};

export const authProfileDelete = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await profileDelete(userId);

    const cacheKey = `profile:${userId}`;
    await redisClient.del(cacheKey);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const authSendToken = (req, res) => {

  const accessToken = generateToken(req.user._id);
  const refreshToken = generateRefreshToken(req.user._id);

  res.redirect(`http://localhost:3000/auth/callback?token=${accessToken}&refreshToken=${refreshToken}`);

};