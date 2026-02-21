const searchUserService = require('../services/searchUser.service');

exports.findUsers = async (req, res) => {
    try {
        const searchQuery = req.params.query;
        const users = await searchUserService.findUsers(searchQuery);
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUserDetailsById = async (req, res) => {
    try {
        const userId = req.params.id;
        const userDetails = await searchUserService.getUserDetailsById(userId);
        res.json(userDetails);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};