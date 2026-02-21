const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const certificateController = require("../controllers/certificate.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/upload", protect, upload.single("certificate"), certificateController.uploadCertificate);

router.get("/all", protect, certificateController.getAllCertificates);

router.get("/download/:id", protect, certificateController.downloadCertificate);

router.delete("/delete/:id", protect, certificateController.deleteCertificate);

module.exports = router;