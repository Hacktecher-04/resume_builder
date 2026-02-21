import {
    uploadTemplates,
    getCategories,
    getTemplatesByCategory,
    getTemplateById,
    getTemplates,
    getNewTemplates,
    deleteResumeTemplate
} from "../services/resumeTemplates.service.js";

export const uploadResumeTemplates = async (req, res) => {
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
        const templates = await uploadTemplates(templateName, category, templateDescription, templateCode, dummyCode, templatesToUpload);
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const getcategories = async (req, res) => {
    try {
        const categories = await getCategories();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTemplatesBycategory = async (req, res) => {
    try {
        const { category } = req.params;
        const templates = await getTemplatesByCategory(category);
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTemplateByid = async (req, res) => {
    try {
        const { id } = req.params;
        const template = await getTemplateById(id);
        res.json(template);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTemplate = async (req, res) => {
    try {
        const templates = await getTemplates();
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getNewTemplate = async (req, res) => {
    try {
        const templates = await getNewTemplates();
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteResumeTemplates = async (req, res) => {
    try {
        const ids = req.body.ids
        if (!ids || ids.length === 0) {
            return res.status(400).json({ error: 'No template IDs provided.' });
        }
        await deleteResumeTemplate(ids);
        res.status(200).json({ message: 'Resume templates deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}