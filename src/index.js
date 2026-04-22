import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
connectDB();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "Student Planner API is running" });
});
app.use("/api/tasks", taskRoutes);
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

