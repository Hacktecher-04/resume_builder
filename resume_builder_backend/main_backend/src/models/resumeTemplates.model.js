const mongoose = require('mongoose')

const resumeTemplateSchema = new mongoose.Schema({
    templateName : {
        type : String,
        required : true
    },
    templateDescription : {
        type : String,
        required : true
    },
    preView : {
        type : String,
        required : true
    },
    category : {
        type : String,
        required : true
    },
    templateCode : {
        type : String,
        required : true,
        unique : true
    },
    dummyCode : {
        type : String,
        required : true,
        unique : true
    }
}, {
    timestamps : true
})

const resumeTemplateModel = mongoose.model('resumeTemplates', resumeTemplateSchema)

module.exports = resumeTemplateModel