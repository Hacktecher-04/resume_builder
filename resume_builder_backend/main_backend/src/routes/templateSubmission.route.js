const express = require('express');
const templateSubmmissionRoutes = require('../controllers/templateSubmission.controller');
const { protect, isAdmin } = require('../middlewares/auth.middleware');
const multer = require('multer')
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.use(protect);

router.post('/submit', upload.single('previewImage'), templateSubmmissionRoutes.submitTemplate);
router.get('/get', templateSubmmissionRoutes.getSubmittedTemplates);
router.delete('/template', templateSubmmissionRoutes.deleteSubmittedTemplates);
router.get('/template',isAdmin, templateSubmmissionRoutes.adminGetSubmittedTemplates)
router.put('/template/:id',isAdmin, templateSubmmissionRoutes.adminUpdateSubmittedTemplate);

module.exports = router;