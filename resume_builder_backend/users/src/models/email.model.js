import mongoose from "mongoose";   

const emailSchema = new mongoose.Schema({
    otphash : { type: String, required: true },
    email: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } }
});

export default mongoose.model('Email', emailSchema);
