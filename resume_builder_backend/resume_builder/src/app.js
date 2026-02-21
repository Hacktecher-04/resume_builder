import express from "express";
import cors from "cors";
import resumeTemplatesRoute from "./routes/resumeTemplates.route.js";
import resumeBuilderRoute from "./routes/resume.builder.route.js"
import templateSubmissionRoute from "./routes/templateSubmission.route.js"
import certificateRoute from "./routes/certificate.route.js"

const app = express();

app.use(cors({
    origin : "http://localhost:5000",
    withCrendentilas : true
}))

app.use(express.json());

app.use('/api/resume-builder', resumeBuilderRoute);
app.use('/api/resume-templates', resumeTemplatesRoute);
app.use('/api/template-submission', templateSubmissionRoute);
app.use('/api/certificate', certificateRoute)

export default app;