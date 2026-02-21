const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
  general: {
    appName: { type: String, default: "Resume Builder Pro" },
    appLogo: String,
    defaultLanguage: { type: String, default: "en" },
    timezone: { type: String, default: "UTC" },
    maintenanceMode: { type: Boolean, default: false }
  },
  auth: {
    jwtExpiry: { type: String, default: "7d" },
    maxLoginAttempts: { type: Number, default: 5 },
    sessionTimeout: { type: Number, default: 3600 },
    allowedOAuth: [String],
    captchaEnabled: { type: Boolean, default: true }
  },
  user: {
    freeUser: {
      resumeLimit: { type: Number, default: 3 },
      downloadLimit: { type: Number, default: 2 },
      watermark: { type: Boolean, default: true }
    },
    premiumUser: {
      priceMonthly: Number,
      priceYearly: Number,
      resumeLimit: Number,
      aiLimit: Number
    },
    trialPeriodDays: { type: Number, default: 7 }
  },
  resume: {
    templatesAvailable: [String],
    defaultTemplate: String,
    maxSections: Number,
    sectionOrderEditable: Boolean,
    exportFormats: [String]
  },
  ai: {
    aiEnabled: { type: Boolean, default: true },
    aiDailyLimit: Number,
    feedbackLimitPerResume: Number,
    aiProvider: { type: String, default: "Gemini" },
    aiResponseLength: { type: String, enum: ["short", "medium", "long"], default: "medium" }
  },
  analytics: {
    analyticsRefreshRate: { type: Number, default: 60 },
    logLevel: { type: String, default: "info" },
    errorReporting: { type: Boolean, default: true },
    trackDownloads: { type: Boolean, default: true }
  },
  email: {
    smtpConfig: Object,
    supportEmail: String,
    sendWelcomeMail: Boolean,
    sendResumeReadyMail: Boolean
  },
  files: {
    maxFileSizeMB: Number,
    allowedFileTypes: [String],
    storageProvider: { type: String, default: "local" }
  },
  payment: {
    currency: String,
    paymentProviders: [String],
    taxPercentage: Number,
    invoicePrefix: String
  },
  admin: {
    roleBasedAccess: Object,
    maxAdmins: Number,
    auditLogsEnabled: Boolean
  }
});

module.exports = mongoose.model("Settings", settingsSchema);
