const reportService = require('../services/reports.service');

exports.submitReport = async (req, res) => {
    try {
        const report = await reportService.submitReports(req.user._id, req.body);
        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getReports = async (req, res) => {
    try {
        const reports = await reportService.getReports();
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getReportById = async (req, res) => {
    try {
        const report = await reportService.getReportById(req.params.id);
        res.status(200).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateReport = async (req, res) => {
    try {
        const report = await reportService.updateReport(req.params.id, req.body);
        res.status(200).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.sendMessage = async (req, res) => {
    try {
        const userId = req.params.id;
        const message = {
            reportNumber: req.body.reportNumber,
            reportDetails: req.body.reportDetails
        }
        const report = await reportService.sendEmail(userId, message);
        res.status(200).json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


exports.deleteReport = async (req, res) => {
    try {
        await reportService.deleteReport(req.params.id);
        res.status(204).send();
    }
    catch {
        res.status(500).json({ error: error.message });
    }
}