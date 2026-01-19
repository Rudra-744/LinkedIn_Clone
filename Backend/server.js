import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/post.routes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(postRoutes);

const start = async () => {
  const connectDB = await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected ✅");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}🚀`));
};

start();
