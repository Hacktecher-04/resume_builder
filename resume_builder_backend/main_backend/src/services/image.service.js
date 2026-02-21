const imagekit = require('../config/image');

const profileURL = async (userId, profileBuffer) => {
  const folderPath = `resume_builder/${userId}/profile`;
  const listFiles = await imagekit.listFiles({
    path: folderPath,
    limit: 1,
  });
  if (listFiles.length > 0) {
    await imagekit.deleteFile(listFiles[0].fileId);
  }
  return imagekit.upload({
    file: profileBuffer,
    fileName: `${userId}_${Date.now()}`,
    folder: folderPath,
  });
};

const preViewTemplate = async (fileBuffer, templateId) => {
  return imagekit.upload({
    file: fileBuffer,
    fileName: templateId,
    folder: 'resume_builder/template',
  })
}

const userResume = async (userId, fileBuffer, fileName) => {
  const folderPath = `resume_builder/${userId}/resume`;
  return imagekit.upload({
    file: fileBuffer,
    fileName: fileName,
    folder: folderPath,
    useUniqueFileName: true,
  });
};

const userSubmissionTemplate = async (userId, fileBuffer, fileName) => {
  const folderPath = `resume_builder/${userId}/userSumbmissionTemplate`;
  return imagekit.upload({
    file: fileBuffer,
    fileName: fileName,
    folder: folderPath,
    useUniqueFileName: true,
  });
};

const userCertificate = async (userId, fileBuffer, fileName) => {
  const folderPath = `resume_builder/${userId}/certificate`;
  return imagekit.upload({
    file: fileBuffer,
    fileName: fileName,
    folder: folderPath,
    useUniqueFileName: true,
  });
};


// Upload certificate or resume
async function uploadToImageKit(fileBuffer, fileName, folder = "/certificates") {
  const upload = await imagekit.upload({
    file: fileBuffer,
    fileName,
    folder,
  });
  return upload;
}

// Secure download (stream)
async function getFileStream(fileId) {
  const url = imagekit.url({
    path: fileId,
    signed: true,
    expireSeconds: 300, // 5 mins secure URL
  });
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  const readable = new stream.PassThrough();
  readable.end(Buffer.from(buffer));
  return readable;
}

/**
 * Delete a file from ImageKit
 * @param {string} fileId - ImageKit fileId
 */
async function resumedeleteFile(fileId) {
  try {
    await imagekit.deleteFile(fileId);
    return true;
  } catch (err) {
    console.error('ImageKit delete error:', err.message);
    return false;
  }
}

/**
 * Get signed URL for private file access
 * @param {string} filePath - ImageKit file path
 * @param {number} expireSeconds - link validity in seconds
 */
function resumegetSignedUrl(filePath, expireSeconds = 300) {
  return imagekit.getAuthenticationParameters({ expireSeconds });
}


module.exports = {
  profileURL,
  preViewTemplate,
  userResume,
  userSubmissionTemplate,
  userCertificate,
  uploadToImageKit,
  getFileStream,
  resumedeleteFile,
  resumegetSignedUrl
}