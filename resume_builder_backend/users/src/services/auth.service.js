import authModel from "../models/auth.model.js";
import { generateToken, generateRefreshToken } from "../utils/jwt.js";
import sendotpEmail from "../utils/email.js";
import emailModel from "../models/email.model.js";
import bcrypt from "bcrypt";

export const register = async (userData) => {
  try {
    const finduser = await authModel.findOne({ email: userData.email });
    if(finduser) {
      throw new Error("email already exists");
    }
    const user = await authModel.create({
      name: `${userData.fullName.firstName} ${userData.fullName.lastName}`,
      email: userData.email,
      password: userData.password,
    });

    const accessToken = generateToken(user);
    const refreshToken = generateRefreshToken(user);
    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const login = async (credentials) => {
  try {
    const user = await authModel.findOne({ email: credentials.email });
    if (!user || !(await user.comparePassword(credentials.password))) {
      throw new Error('Invalid credentials');
    }
    const accessToken = generateToken(user);
    const refreshToken = generateRefreshToken(user);
    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProfile = async (userId) => {
  try {
    const user = await authModel.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return {
      success: true,
      user: {
        name: user.name,
        username: user.username,
        email: user.email,
        profilePicture: user.profilePicture,
        role : user.role
      },
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getData = async (userId) => {
  try {
    const user = await authModel.findById(userId).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return {
      success: true,
      user
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateProfile = async (userId, updateData, profilePicture) => {
  try {
    const user = await authModel.findByIdAndUpdate(
      userId,
      {
        username: updateData.username,
        profilePicture: profilePicture,
      },
      { new: true, runValidators: true }
    );
    if (!user) {
      throw new Error('User not found');
    }
    return {
      user: {
        name: user.name,
        username: user.username,
        email: user.email,
        profilePicture: user.profilePicture,
      },
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    const user = await authModel.findById(userId);
    if (!user || !(await user.comparePassword(currentPassword))) {
      throw new Error('Invalid current password');
    }
    user.password = newPassword;
    await user.save();
    return { message: 'Password changed successfully' };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const verifyEmail = async (email) => {
  try {
    const user = await authModel.findOne({ email });
    if (!user) {
      throw new Error('User not found');
    }
    return { message: 'Email exists' };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const sendotp = async (email) => {
  try {
    const user = await authModel.findOne({ email });
    if (!user) {
      throw new Error('User not found');
    }

    const otp = await sendotpEmail.sendOTPEmail(email);
    if (!otp) {
      throw new Error('Failed to send OTP');
    }

    const otphash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const existing = await emailModel.findOne({ email });

    if (existing) {
      await emailModel.updateOne({ email }, { $set: { otphash, expiresAt } });
    } else {
      await emailModel.create({ email, otphash, expiresAt });
    }

    return { message: 'OTP sent successfully' };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const verifyOtp = async (email, otp) => {
  try {
    const emailRecord = await emailModel.findOne({ email });
    if (!emailRecord) {
      throw new Error('Email not found');
    }

    const isVerified = await bcrypt.compare(otp, emailRecord.otphash);
    if (!isVerified) {
      throw new Error('Invalid OTP');
    }

    const user = await authModel.findOne({ email })
    if (!user) {
      throw new Error('User not found')
    }

    const accessToken = generateToken(user)

    await emailModel.findOneAndDelete({ email });

    return { accessToken };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const resetPassword = async (email, newPassword ) => {
  try {
    const user = await authModel.findOne({ email });
    user.password = newPassword;
    await user.save();
    return { message: 'Password reset successfully' };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const refreshToken = async (userId) => {
  try {
    const user = await authModel.findById(userId);
    if (!user) throw new Error('User not found');

    const accessToken = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const profileDelete = async (userId) => {
  try {
    await authModel.findByIdAndDelete({ _id: userId });
    return { message: 'Profile deleted successfully' };
  } catch (error) {
    throw new Error(error.message);
  }
};