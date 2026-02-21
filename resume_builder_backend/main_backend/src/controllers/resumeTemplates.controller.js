const resumeTemplateService = require('../services/resumeTemplates.service');

exports.uploadResumeTemplates = async (req, res) => {
    try {
        const templatesToUpload = req.files;
        const templateName = req.body.name;
        const templateDescription = req.body.description;
        const templateCode = req.body.code;
        const dummyCode = req.body.dummyCode;
        const category = req.body.category;

        if (!templateName || !templateDescription || !templateCode || !dummyCode || !category) {
            return res.status(400).json({ error: 'All template fields are required.' });
        }

        if (!templatesToUpload || templatesToUpload.length === 0) {
            return res.status(400).json({ error: 'No templates uploaded.' });
        }
        const templates = await resumeTemplateService.uploadTemplates(templateName, category, templateDescription, templateCode, dummyCode, templatesToUpload);
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getCategories = async (req, res) => {
    try {
        const categories = await resumeTemplateService.getCategories();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTemplatesByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const templates = await resumeTemplateService.getTemplatesByCategory(category);
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTemplateById = async (req, res) => {
    try {
        const { id } = req.params;
        const template = await resumeTemplateService.getTemplateById(id);
        res.json(template);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTemplates = async (req, res) => {
    try {
        const templates = await resumeTemplateService.getTemplates();
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getNewTemplates = async (req, res) => {
    try {
        const templates = await resumeTemplateService.getNewTemplates();
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteResumeTemplates = async (req, res) => {
    try {
        const ids = req.body.ids
        if (!ids || ids.length === 0) {
            return res.status(400).json({ error: 'No template IDs provided.' });
        }
        await resumeTemplateService.deleteResumeTemplate(ids);
        res.status(200).json({ message: 'Resume templates deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}