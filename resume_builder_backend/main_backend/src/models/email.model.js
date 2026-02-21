const mongoose = require('mongoose');   

const emailSchema = new mongoose.Schema({
    otphash : { type: String, required: true },
    email: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } }
});

module.exports = mongoose.model('Email', emailSchema);
