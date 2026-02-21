const express = require('express');
const reportsController = require('../controllers/reports.controller');
const { protect, isAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(protect)

router.get('/reports', reportsController.getReports);
router.post('/reports', reportsController.submitReport);
router.get('/reports/:id', reportsController.getReportById);
router.put('/reports/:id',isAdmin, reportsController.updateReport);
router.post('/sendMessage/:id',isAdmin, reportsController.sendMessage)
router.delete('/reports/:id',isAdmin, reportsController.deleteReport);

module.exports = router