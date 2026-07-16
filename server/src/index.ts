import dotenv from "dotenv";
dotenv.config(); // Must be first — before any import reads process.env

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/db";

// import routes
import authRoutes from "./routes/auth.routes";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);

// Connect to MongoDB then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });
});