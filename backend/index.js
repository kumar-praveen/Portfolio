import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contact.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: [process.env.FRONTEND_URL] }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running" });
});
app.get("/health", (req, res) => res.status(200).send("ok"));

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port ${PORT}`);
});
