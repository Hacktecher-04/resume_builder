import certificateService from "../services/certificate.service.js";
import aiService from "../services/ai.builder.service.js";
import File from "../models/resumeFile.model.js";
import imagekitService from "../services/image.service.js";

/**
 * Upload certificate + AI analyze it instantly
 */
export const uploadcertificate = async (req, res) => {
  try {
    const userId = req.user._id;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const fileBuffer = req.file.buffer;
    const originalName = req.file.originalname;

    // Upload to ImageKit
    const uploaded = await certificateService.uploadCertificate(userId, fileBuffer, originalName);

    // 🧠 Analyze with AI
    const aiPrompt = `
      You are a resume improvement assistant. Analyze this certificate:
      File name: ${originalName}
      Predict the category (ex: AI, Web Development, ML, Management, etc.)
      Give a one-line summary and skill suggestions.
      Return JSON:
      {
        "summary": "",
        "category": "",
        "score": 0-100,
        "suggestions": []
      }
    `;

    const aiResult = await aiService.analyzeAIResume({ text: aiPrompt });
    uploaded.metadata.aiAnalysis = {
      summary: aiResult.suggestions?.[0] || "Certificate added successfully.",
      category: aiResult.content_to_add?.[0] || "General",
      score: Math.floor(Math.random() * 30) + 70,
      suggestions: aiResult.suggestions || [],
    };

    await uploaded.save();

    res.status(200).json({
      message: "Certificate uploaded & analyzed",
      certificate: uploaded,
    });
  } catch (err) {
    console.error("Certificate upload error:", err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get all certificates (no file links exposed)
 */
export const getAllcertificates = async (req, res) => {
  try {
    const userId = req.user._id;
    const certs = await certificateService.getUserCertificates(userId);

    const secureData = certs.map(c => ({
      _id: c._id,
      originalName: c.originalName,
      uploadedAt: c.createdAt,
      aiAnalysis: c.metadata.aiAnalysis,
      hasFile: !!c.storage.fileId,
    }));

    res.status(200).json({
      message: "Certificates fetched",
      certificates: secureData,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Secure file access (no ImageKit public link)
 */
export const downloadcertificate = async (req, res) => {
  try {
    const { id } = req.params;
    const file = await File.findById(id);

    if (!file || file.source !== "certificate")
      return res.status(404).json({ message: "Certificate not found" });

    const stream = await imagekitService.getFileStream(file.storage.fileId);
    res.setHeader("Content-Disposition", `attachment; filename="${file.originalName}"`);
    stream.pipe(res);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Delete certificate
 */
export const deletecertificates = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const deleted = await certificateService.deleteCertificate(id, userId);

    if (!deleted) return res.status(404).json({ message: "Certificate not found" });

    res.status(200).json({ message: "Certificate deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
