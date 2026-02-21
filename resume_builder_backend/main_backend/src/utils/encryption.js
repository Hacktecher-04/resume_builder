// src/utils/encryption.js
const crypto = require("crypto");

const algorithm = "aes-256-cbc"; // Secure symmetric encryption
const key = crypto
  .createHash("sha256")
  .update(String(process.env.ENCRYPT_SECRET))
  .digest("base64")
  .substring(0, 32);

/**
 * Encrypt any string data using AES-256-CBC.
 * Returns a base64 string containing IV + encrypted data.
 */
function encryptData(data) {
  try {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(JSON.stringify(data), "utf8", "base64");
    encrypted += cipher.final("base64");
    const ivString = iv.toString("base64");
    return ivString + ":" + encrypted;
  } catch (err) {
    console.error("Encryption failed:", err.message);
    return null;
  }
}

/**
 * Decrypt previously encrypted data.
 */
function decryptData(encryptedData) {
  try {
    const [ivString, encrypted] = encryptedData.split(":");
    const iv = Buffer.from(ivString, "base64");
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encrypted, "base64", "utf8");
    decrypted += decipher.final("utf8");
    return JSON.parse(decrypted);
  } catch (err) {
    console.error("Decryption failed:", err.message);
    return null;
  }
}

module.exports = { encryptData, decryptData };