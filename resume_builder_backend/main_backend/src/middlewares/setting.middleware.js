  const Settings = require("../models/settings.model");
  const { refreshToken } = require('../middlewares/auth.middleware')

  async function settingsMiddleware(req, res, next) {
    try {
      const settings = await Settings.findOne();

      if (!settings) {
        return res.status(404).json({ success: false, message: "Settings not found" });
      }

      if (settings.general.maintenanceMode == true) {
        if (!req.originalUrl.startsWith("/api/admin")) {
          return res.status(503).json({ success: false, message: "Site under maintenance" });
        }
      }

      req.settings = settings; 
      next();
    } catch (err) {
      console.error("Settings fetch failed:", err);
      res.status(500).json({ error: "Internal error in maintenance" });
    }
  }

  module.exports = settingsMiddleware;