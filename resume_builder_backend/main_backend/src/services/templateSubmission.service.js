const templateSubmissionModel = require("../models/templateSubmission.model");
const resumeTemplatesModel = require("../models/resumeTemplates.model");
const {sendtemplateRejectedNotification} =require('../utils/email')
const authModel = require('../models/auth.model')

exports.submitTemplate = async (userId, username, templateData) => {
    try {
        if (!templateData) {
            throw new Error("Template data is required");
        }
        const submittedTemplate = await templateSubmissionModel.create({
            username,
            submittedBy: userId,
            name: templateData.name,
            code: templateData.code,
            dummyCode: templateData.dummyCode,
            category: templateData.category,
            previewImage: templateData.previewImage,
            Description: templateData.Description
        });
        return submittedTemplate;
    } catch (error) {
        throw new Error(error.message);
    }
}

exports.getSubmittedTemplates = async (userId) => {
    try {
        const submittedTemplates = await templateSubmissionModel.find({ submittedBy: userId });
        return submittedTemplates;
    } catch (error) {
        throw new Error("Failed to fetch submitted templates");
    }
}

exports.deleteSubmittedTemplate = async (id) => {
    try {
        if (!Array.isArray(id) || id.length === 0) {
            throw new Error("Please provide an array of IDs to delete.");
        }

        const deletedSubmittedTemplate = await templateSubmissionModel.deleteMany({
            _id: { $in: id }
        });

        return {
            message: `${deletedSubmittedTemplate.deletedCount} Templates Deleted Successfully`,
            deletedSubmittedTemplate
        };
    } catch (err) {
        throw new Error(err.message);
    }
};

exports.adminGetSubmittedTemplates = async () => {
    try {
        const submittedTemplates = await templateSubmissionModel.find();
        return submittedTemplates;
    } catch (error) {
        throw new Error("Failed to fetch submitted templates");
    }
}

exports.adminUpdateTemplate = async (templateId, updateStatus, message) => {
    try {
        const updatedTemplate = await templateSubmissionModel.findByIdAndUpdate(templateId, { status: updateStatus }, { new: true });
        if (updateStatus === "approved") {
            try {
                const resumeTemplate = await resumeTemplatesModel.create({
                    templateName: updatedTemplate.name,
                    templateDescription: updatedTemplate.Description,
                    preView: updatedTemplate.previewImage,
                    category: updatedTemplate.category,
                    templateCode: updatedTemplate.code,
                    dummyCode : dummyCode
                })
                if (!resumeTemplate) {
                    throw new Error("template not uploaded");
                }
            } catch (err) {
                throw new Error("data not uploaded");
            }
        }
        if (updateStatus === "rejected") {
            if (!message) {
                throw new Error("Message not found")
            }
            const user = await authModel.findById(updatedTemplate.submittedBy);
            try {
                const email =await sendtemplateRejectedNotification(user, message)
                if(email.success === "false") {
                    throw new Error("Email not send");
                }
            } catch (error) {
                throw new Error("Email not sended");
            }
        }
        return {
            message: "Template status updated successfully",
            updatedTemplate,
        };
    } catch (error) {
        throw new Error(error.message);
    }
}