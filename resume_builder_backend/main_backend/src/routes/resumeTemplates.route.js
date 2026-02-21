const express = require('express');
const resumeTemplatesController = require('../controllers/resumeTemplates.controller');
const { protect, isAdmin} = require('../middlewares/auth.middleware');
const muler = require('multer');
const router = express.Router();
const storage = muler.memoryStorage();
const upload = muler({ storage });
 
router.use(protect)

router.post('/upload',isAdmin, upload.array('template'), resumeTemplatesController.uploadResumeTemplates);
router.get('/templates', resumeTemplatesController.getCategories);
router.get('/templates/admin',resumeTemplatesController.getTemplates);
router.get('/templates/new', resumeTemplatesController.getNewTemplates);
router.get('/templates/:category', resumeTemplatesController.getTemplatesByCategory);
router.get('/templates/id/:id', resumeTemplatesController.getTemplateById);
router.delete('/delete', isAdmin , resumeTemplatesController.deleteResumeTemplates);

module.exports = router;