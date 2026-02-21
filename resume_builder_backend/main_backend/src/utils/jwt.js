const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET|| 'defaultSecretKey';
const resetKey = process.env.JWT_RESET_KEY || 'defaultResetKey';
const LocalKey = process.env.JWT_LOCAL_KEY || 'deafaultLocalKey';



const generateToken = (user) => {
  return jwt.sign({ id: user._id }, secretKey, { expiresIn: process.env.JWT_EXPIRATION || '1h' });
}

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user._id }, resetKey, { expiresIn: process.env.JWT_RESET_EXPIRATION || '15m' });
}

const generateLocalToken = (data) => {
  return jwt.sign({ id : data._id }, LocalKey, {expiresIn: process.env.JWT_LOCAL_EXPIRATION || '5m'})
}

const verifyToken = (token) => {
  try {
    return jwt.verify(token, secretKey);
  } catch (error) {
    throw error;
  }
}

const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, resetKey);
  } catch (error) {
    throw error;
  }
}

const verifyLocalToken = (token) => {
  try {
    return jwt.verify(token, LocalKey)
  } catch (error) {
    throw error;
  }
}

module.exports = {
  generateToken,
  generateRefreshToken,
  generateLocalToken,
  verifyToken,
  verifyRefreshToken,
  verifyLocalToken
}