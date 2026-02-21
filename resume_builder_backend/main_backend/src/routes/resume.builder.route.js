const express = require("express");
const router = express.Router();
const resumeBuilderController = require("../controllers/resume.builder.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/build", protect, resumeBuilderController.buildResume);

router.put("/update/:id", protect, resumeBuilderController.updateResume);

router.get("/all", protect, resumeBuilderController.getResumes);

module.exports = router;