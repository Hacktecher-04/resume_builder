const Auth = require('../models/auth.model');
const reportsModel = require('../models/reports.model');
const Settings = require('../models/settings.model');
const resumeTemplate = require('../models/resumeTemplates.model');
const templates = require('../models/resumeTemplates.model');
const { sendDeleteNotification } = require('../utils/email');
const { decrypt } = require('../services/encrypt.service');

/**
 * @route GET /users
 * @desc Get all users with merged resumes + userDetails
 */

exports.getDashboard = async (req, res) => {
    try {
        const totalUsers = await Auth.countDocuments();
        const totalTemplates = await resumeTemplate.countDocuments();
        const totalReports = await reportsModel.countDocuments();

        res.status(200).json({
            success: true,
            totalUsers,
            totalTemplates,
            totalReports
        });
    }
    catch (error) {
        console.error("Error fetching dashboard data:", error.message);
    }
}

exports.getAllUsers = async (req, res) => {
    try {
        let users = await Auth.find().lean();

        // Har user ke resumes & userDetails attach karo
        let finalUsers = await Promise.all(users.map(async (user) => {

            // Duplicate remove (by _id or email etc.)
            const uniqueResumes = [];
            const seen = new Set();

            resumes.forEach(r => {
                if (!seen.has(r._id.toString())) {
                    seen.add(r._id.toString());
                    uniqueResumes.push(r);
                }
            });

            return {
                ...user,
                resumes: uniqueResumes,
            };
        }));

        res.status(200).json({ success: true, users: finalUsers });
    } catch (error) {
        console.error("Error fetching users:", error.message);
        res.status(500).json({ success: false, message: "Failed to fetch users." });
    }
};


/**
 * @route DELETE /users/:id
 * @desc Delete user + their data (with notification)
 */
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { message } = req.body;

        if (!message || message.trim() === '') {
            return res.status(400).json({ success: false, message: 'A message explaining the reason for deletion is required.' });
        }

        const user = await Auth.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        const notificationResult = await sendDeleteNotification(user.email, message);

        if (notificationResult && notificationResult.success) {
            await reportsModel.deleteMany({ user: userId });
            await resumeTemplate.deleteMany({ user: userId });
            await Auth.findByIdAndDelete(userId);

            return res.status(200).json({ success: true, message: 'User and their data deleted successfully.' });
        } else {
            return res.status(500).json({ success: false, message: 'Failed to send deletion notification. User was not deleted.' });
        }
    } catch (error) {
        console.error("Error deleting user:", error.message);
        res.status(500).json({ success: false, message: 'Failed to delete user.' });
    }
};


/**
 * @route GET /templates
 * @desc Get all resume templates
 */
exports.getTemplates = async (req, res) => {
    try {
        const allTemplates = await templates.find().lean();
        res.status(200).json({ success: true, templates: allTemplates });
    } catch (error) {
        console.error("Error fetching templates:", error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch templates.' });
    }
};


exports.getAnalytics = async (req, res) => {
    try {
        const totalUsers = await Auth.countDocuments();
        const newUsersThisWeek = await Auth.countDocuments({
            createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        });

        res.json({
            users: totalUsers,
            newUsersThisWeek,
        });
    } catch (err) {
        res.status(500).json({ error: 'Analytics fetch failed' });
    }
};

exports.getSettings = async (req, res) => {
    try {
        const settings = await Settings.findOne();
        res.json(settings);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch settings" });
    }
};

exports.updateSettings = async (req, res) => {
    try {
        const updatedSettings = await Settings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updatedSettings);
    } catch (err) {
        res.status(500).json({ error: "Failed to update settings" });
    }
}