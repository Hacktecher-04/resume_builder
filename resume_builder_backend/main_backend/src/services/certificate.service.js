const File = require("../models/resumeFile.model");
const imagekitService = require("./image.service");

async function uploadCertificate(userId, fileBuffer, originalName) {
  const uploaded = await imagekitService.uploadToImageKit(fileBuffer, originalName, "/certificates");

  const certificate = await File.create({
    userId,
    source: "certificate",
    originalName,
    storage: {
      provider: "imagekit",
      fileId: uploaded.fileId,
      url: uploaded.url,
      thumbnailUrl: uploaded.thumbnailUrl,
    },
  });

  return certificate;   
}

async function getUserCertificates(userId) {
  return await File.find({ userId, source: "certificate" }).sort({ createdAt: -1 });
}

async function deleteCertificate(id, userId) {
  const file = await File.findOneAndDelete({ _id: id, userId });
  return file;
}

module.exports = { uploadCertificate, getUserCertificates, deleteCertificate };
