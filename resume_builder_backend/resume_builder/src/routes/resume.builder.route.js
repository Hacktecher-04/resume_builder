import express from "express";
import {
    buildResume,
    updateResume,
    getResumes
} from "../controllers/resume.builder.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware.protect)

router.post('/build/:id', buildResume);

router.put('/update/:id', updateResume);

router.get('/all', getResumes);

export default router;