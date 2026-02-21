import express from "express";
import multer from "multer";

import {
    uploadResumeTemplates,
    getcategories,
    getTemplate,
    getNewTemplate,
    getTemplatesBycategory,
    getTemplateByid,
    deleteResumeTemplates
} from "../controllers/resumeTemplates.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.use(authMiddleware.protect)

router.post('/upload', authMiddleware.isAdmin, upload.array('template'), uploadResumeTemplates);
router.get('/templates', getcategories);
router.get('/templates/admin', getTemplate);
router.get('/templates/new', getNewTemplate);
router.get('/templates/:category', getTemplatesBycategory);
router.get('/templates/id/:id', getTemplateByid);
router.delete('/delete', authMiddleware.isAdmin, deleteResumeTemplates);

export default router