import mongoose from "mongoose";

const templateSubmissionSchema = new mongoose.Schema({
  username : {type : String, required : true},
  name: { type: String, required: true },
  code: { type: String, required: true },
  dummyCode : {type : String, required : true},
  previewImage: { type: String, required : true },
  category: { type: String, required : true },
  Description: { type: String , required : true },
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Auth" },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("TemplateSubmission", templateSubmissionSchema);