const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middlewares/auth.middleware');
const adminController = require('../controllers/admin.controller');
const authController = require('../controllers/auth.controller');

router.use(protect, isAdmin);

router.get('/me', authController.getProfile);
router.get('/refresh-token', authController.refreshToken);
router.get('/dashboard', adminController.getDashboard)
router.get('/users', adminController.getAllUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/templates', adminController.getTemplates);
router.get('/analytics', adminController.getAnalytics);
router.get('/settings', adminController.getSettings);
router.put('/settings', adminController.updateSettings);

module.exports = router;