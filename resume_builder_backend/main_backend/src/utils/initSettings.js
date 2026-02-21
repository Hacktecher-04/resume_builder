const Settings = require("../models/settings.model");

async function initSettings() {
  const exists = await Settings.findOne();
  if (!exists) {
    await Settings.create({}); // default values use ho jayenge schema ke
    console.log("✅ Default settings created");
  } else {
    console.log("⚡ Settings already exist");
  }
}

module.exports = initSettings;