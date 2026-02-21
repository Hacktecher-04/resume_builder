const templateSubmition = require('../services/templateSubmission.service');
const { userSubmissionTemplate } = require('../services/image.service')

exports.submitTemplate = async (req, res) => {
    try {
        const userId = req.user._id
        const username = req.user.username
        const templateData = JSON.parse(req.body.templateData);

        const preview = req.file.buffer
        const previewImage = await userSubmissionTemplate(userId, preview, username)
        if (!previewImage) {
            throw new Error("Image not uploaded");
        }
        templateData.previewImage = previewImage.url
        const result = await templateSubmition.submitTemplate(userId, username, templateData);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.getSubmittedTemplates = async (req, res) => {
    try {
        const result = await templateSubmition.getSubmittedTemplates(req.user._id);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.deleteSubmittedTemplates = async (req, res) => {
    try {
        const id = req.body.ids
        if (!id || id.length === 0) {
            return res.status(400).json({ error: 'No template IDs provided.' });
        }
        await templateSubmition.deleteSubmittedTemplate(id);
        res.status(200).json({ message: 'Resume templates deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.adminGetSubmittedTemplates = async (req, res) => {
    try {
        const result = await templateSubmition.adminGetSubmittedTemplates();
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.adminUpdateSubmittedTemplate = async (req, res) => {
    try {
        const templateId = req.params.id;
        const { updatedStatus, message } = req.body;
        const result = await templateSubmition.adminUpdateTemplate(templateId, updatedStatus, message);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}