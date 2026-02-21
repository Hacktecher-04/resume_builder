const reportsModel = require('../models/reports.model');
const AuthModel = require('../models/auth.model');
const { sendReportNotification } = require('../utils/email');

exports.submitReports = async (userId, reportsData) => {
    try {
        if (!userId || !reportsData) {
            throw new Error("Invalid request");
        }

        const reportId = Math.floor(1000000000000 + Math.random() * 900000000000).toString();

        console.log(reportsData);
        const reports = await reportsModel.create({
            user : userId,
            reportId : reportId,
            reportName : reportsData.title,
            reportDescription : reportsData.description,
            reportDate : Date.now(),
        });
        return reports;
    } catch (error) {
        throw new Error(error.message);
    }
}

exports.getReports = async () => {
    try {
    const reports = await reportsModel.find();
    return reports;
    } catch (error) {
        throw new Error(error.message);
    }
}

exports.getReportById = async (id) => {
    try {
        const reports = await reportsModel.findById(id);
        return reports;
    } catch (error) {
        throw new Error(error.message);
    }
}

exports.updateReport = async (id, status) => {
    try {
        if (!id || !status) {
            throw new Error("Invalid request");
        }
        const reports = await reportsModel.findByIdAndUpdate(id, status);
        return reports;
    } catch (error) {
        throw new Error("Something went wrong");
    }
}

exports.sendEmail = async (userId, message) => {
    try {
        const user = await AuthModel.findOne({ _id : userId })
        if (!user) {
            throw new Error("Invalid request");
        }
        if (!message) {
            throw new Error("Invalid request");
        }
        const reports = await sendReportNotification(user, message);
        return reports;
    } catch (error) {
        throw new Error("Something went wrong");
    }
}

exports.deleteReport = async (id) => {
    try {
        if (!id) {
            throw new Error("Invalid request");
        }
        const reports = await reportsModel.findByIdAndDelete(id);
        return reports;
    } catch (error) {
        throw new Error("Something went wrong");
    }
}