const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, default: "AI Generated Resume" },
  baseTemplate: { type: Object, required: true },
  personalData: { type: Object, required: true },
  finalResume: { type: Object },
  aiSuggestions: { type: Array, default: [] },
  aiFeedbacks: [
    {
      feedback: { type: Object },
      updatedAt: { type: Date, default: Date.now },
    }
  ],
  updateHistory: [
    {
      personalData: Object,
      finalResume: Object,
      updatedAt: { type: Date, default: Date.now },
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);
