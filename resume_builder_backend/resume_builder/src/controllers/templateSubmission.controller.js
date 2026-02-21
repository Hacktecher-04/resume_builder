import {
    submitTemplate,
    getSubmittedTemplates,
    deleteSubmittedTemplate,
    adminGetSubmittedTemplates,
    adminUpdateTemplate
} from "../services/templateSubmission.service.js";
import imageService from "../services/image.service.js";

export const submitTemplates = async (req, res) => {
    try {
        const userId = req.user._id
        const username = req.user.username
        const templateData = JSON.parse(req.body.templateData);

        const preview = req.file.buffer
        const previewImage = await imageService.userSubmissionTemplate(userId, preview, username)
        if (!previewImage) {
            throw new Error("Image not uploaded");
        }
        templateData.previewImage = previewImage.url
        const result = await submitTemplate(userId, username, templateData);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const getSubmittedTemplate = async (req, res) => {
    try {
        const result = await getSubmittedTemplates(req.user._id);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const deleteSubmittedTemplates = async (req, res) => {
    try {
        const id = req.body.ids
        if (!id || id.length === 0) {
            return res.status(400).json({ error: 'No template IDs provided.' });
        }
        await deleteSubmittedTemplate(id);
        res.status(200).json({ message: 'Resume templates deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const adminGetSubmittedTemplate = async (req, res) => {
    try {
        const result = await adminGetSubmittedTemplates();
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const adminUpdateSubmittedTemplate = async (req, res) => {
    try {
        const templateId = req.params.id;
        const { updatedStatus, message } = req.body;
        const result = await adminUpdateTemplate(templateId, updatedStatus, message);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}