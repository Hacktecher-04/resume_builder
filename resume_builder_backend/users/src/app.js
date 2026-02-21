import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js"
import searchRoutes from "./routes/searchUserRoutes.js"

const app = express();

// ✅ Middlewares
app.use(cors({
  origin: "http://localhost:5000" || process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/search', searchRoutes);

export default app;