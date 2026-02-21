import express from "express";
import multer from "multer";

import { 
    uploadcertificate,
    getAllcertificates,
    downloadcertificate,
    deletecertificates
} from "../controllers/certificate.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.use(authMiddleware.protect)

router.post("/upload", upload.single("certificate"), uploadcertificate);

router.get("/all", getAllcertificates);

router.get("/download/:id", downloadcertificate);

router.delete("/delete/:id", deletecertificates);

export default router;