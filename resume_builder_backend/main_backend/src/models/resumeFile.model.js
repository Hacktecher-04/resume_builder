// src/models/File.js
const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const FileSchema = new mongoose.Schema({
  _id: { type: String, default: () => uuidv4() },
  userId: { type: String, required: true, index: true },
  resumeId: { type: String, ref: 'Resume', default: null },
  originalName: { type: String, required: true },
  size: { type: Number, default: 0 },
  mimeType: { type: String, required: true },

  // 🟢 ImageKit storage metadata
  storage: {
    provider: { type: String, enum: ['imagekit'], default: 'imagekit' },
    fileId: { type: String, required: true },  // ImageKit unique fileId
    url: { type: String, required: true },     // public URL
    thumbnailUrl: { type: String, default: null },
    folderPath: { type: String, default: '/resumes' }, // default folder on ImageKit
  },

  // If the file is AI-generated or user-uploaded
  source: { type: String, enum: ['user-upload','ai-generated','system'], default: 'user-upload' },

  // Parsing info
  parsed: { type: Boolean, default: false },
  parsedText: { type: String, default: '' },

  createdAt: { type: Date, default: () => new Date() },
  updatedAt: { type: Date, default: () => new Date() }
});

FileSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('File', FileSchema);