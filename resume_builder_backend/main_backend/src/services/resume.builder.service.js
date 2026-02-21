const Resume = require("../models/resume.model");

async function saveGeneratedResume(userId, personalData, baseTemplate, finalResume, aiSuggestions, feedback) {
  const resume = await Resume.create({
    userId,
    personalData,
    baseTemplate,
    finalResume,
    aiSuggestions,
    aiFeedbacks: [{ feedback }],
  });
  return resume;
}

async function updateAIResume(resumeId, newPersonalData, newFinalResume, newFeedback) {
  const resume = await Resume.findById(resumeId);
  if (!resume) throw new Error("Resume not found");

  // Save old version in history
  resume.updateHistory.push({
    personalData: resume.personalData,
    finalResume: resume.finalResume,
  });

  resume.personalData = newPersonalData;
  resume.finalResume = newFinalResume;
  resume.aiSuggestions = newFeedback?.suggestions || [];
  resume.aiFeedbacks.push({ feedback: newFeedback });

  await resume.save();
  return resume;
}

async function getUserResumes(userId) {
  return await Resume.find({ userId }).sort({ createdAt: -1 });
}

module.exports = {
  saveGeneratedResume,
  updateAIResume,
  getUserResumes,
};
