const express = require('express');
const router = express.Router();
const searchUserController = require('../controllers/searchUser.controller');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

router.get('/search/:query', searchUserController.findUsers)
router.get('/userdata/:id', searchUserController.getUserDetailsById)

module.exports = router;