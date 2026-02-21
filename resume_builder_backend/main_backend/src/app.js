require('dotenv').config({ path: '.env' });

const express = require('express');
// const helmet = require('helmet'); 
// const rateLimit = require('express-rate-limit'); 
// const sanitize = require('express-mongo-sanitize');

const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.route');
const searchUserRoutes = require('./routes/searchUserRoutes');
const resumeTemplateRoutes = require('./routes/resumeTemplates.route')
const templateSubmissionRoutes = require('./routes/templateSubmission.route')
const reportsRoutes = require('./routes/reports.route')
const resume = require('./routes/resume.builder.route')
const settingsMiddleware = require("./middlewares/setting.middleware");
const cookieParser = require('cookie-parser');
const passport = require('passport');
const cors = require('cors');
const app = express();
require('./config/redis');
require('./config/passport');

const allowedOrigins = "http://localhost:3000" || process.env.FRONTEND_URL;

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

// app.use(helmet());

app.use(express.json());
// app.use((req, res, next) => {
//   if (req.body) req.body = sanitize.sanitize(req.body);
//   if (req.params) req.params = sanitize.sanitize(req.params);
//   next();
// });

app.use(cookieParser());
app.use(passport.initialize());

// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, 
//   max: 120, 
//   message: 'Too many requests from this IP, please try again after 15 minutes',
// });

app.use(settingsMiddleware);
// app.use('/', limiter);

app.get("/", (req, res) => {
  res.status(200).json({ status: "success",  message: "Test route working" });
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', searchUserRoutes);
app.use('/api/resume-templates', resumeTemplateRoutes)
app.use('/api/template-submission', templateSubmissionRoutes)
app.use('/api/reports', reportsRoutes)
app.use('/api/resume', resume)

app.use((err, req, res, next) => {
  console.error('ERROR 💥', err);
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Something went very wrong!',
  });
});

module.exports = app;