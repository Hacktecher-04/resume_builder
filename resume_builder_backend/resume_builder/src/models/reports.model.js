const mongoose = require('mongoose');

const reportsSchema = new mongoose.Schema({
      user : { type: mongoose.Schema.Types.ObjectId, ref: 'Auth', required: true },
      reportId: { type: String, required: true },
      reportName: { type: String, required: true },
      reportDescription: { type: String, required: true },
      reportDate: { type: Date, required: true },   
      status : { type: String,enum: ['Pending', 'In Progress', 'resolved'], default: 'Pending',  required: true }
})

const Reports = mongoose.model('Reports', reportsSchema);

module.exports = Reports;