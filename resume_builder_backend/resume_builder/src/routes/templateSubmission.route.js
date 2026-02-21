import express from "express";
import multer from "multer"

import {
    submitTemplates,
    getSubmittedTemplate,
    deleteSubmittedTemplates,
    adminGetSubmittedTemplate,
    adminUpdateSubmittedTemplate
} from "../controllers/templateSubmission.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.use(authMiddleware.protect);

router.post('/submit', upload.single('previewImage'), submitTemplates);
router.get('/get', getSubmittedTemplate);
router.delete('/template', deleteSubmittedTemplates);
router.get('/template', authMiddleware.isAdmin, adminGetSubmittedTemplate)
router.put('/template/:id', authMiddleware.isAdmin, adminUpdateSubmittedTemplate);

export default router;