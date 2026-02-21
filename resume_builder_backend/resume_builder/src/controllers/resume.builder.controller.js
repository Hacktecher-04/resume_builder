import builderService  from "../services/resume.builder.service.js";
import aiBuilder from "../services/ai.builder.service.js";
import resumeTemplates from "../models/resumeTemplates.model.js";

export const buildResume = async (req, res) => {
  try {
    const userId = req.user._id;
    const personalData = req.body;
    const template = await resumeTemplates.findById(req.params.id);
    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }
    const prebuiltTemplate = template.dummyCode;
    const finalResume = await aiBuilder.generateAIResume(personalData, prebuiltTemplate);
    const feedback = await aiBuilder.analyzeAIResume(finalResume);

    const saved = await builderService.saveGeneratedResume(
      userId,
      personalData,
      prebuiltTemplate,
      finalResume,
      feedback.suggestions,
      feedback
    );

    res.status(200).json({
      message: "AI Resume generated successfully",
      resume: saved,
      feedback,
    });
  } catch (err) {
    console.error("Resume build error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const newPersonalData = req.body;

    const existing = await builderService.getUserResumes(req.user._id);
    const found = existing.find(r => r._id.toString() === id);
    if (!found) return res.status(404).json({ message: "Resume not found" });

    const newFinalResume = await aiBuilder.generateAIResume(newPersonalData, found.baseTemplate);
    const newFeedback = await aiBuilder.analyzeAIResume(newFinalResume);

    const updated = await builderService.updateAIResume(id, newPersonalData, newFinalResume, newFeedback);

    res.status(200).json({
      message: "AI Resume updated successfully",
      resume: updated,
      feedback: newFeedback,
    });
  } catch (err) {
    console.error("Resume update error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getResumes = async (req, res) => {
  try {
    const userId = req.user._id;
    const resumes = await builderService.getUserResumes(userId);
    res.status(200).json({ message: "Resumes fetched", resumes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};