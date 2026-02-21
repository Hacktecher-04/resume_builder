import {
    findUsers,
    getFullUserProfile,
} from '../services/searchUser.service.js';

export const findusers = async (req, res) => {
    try {
        const searchQuery = req.params.query;
        const users = await findUsers(searchQuery);
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getuserDetailsById = async (req, res) => {
    try {
        const userId = req.params.id;
        const userDetails = await getFullUserProfile(userId);
        res.json(userDetails);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};