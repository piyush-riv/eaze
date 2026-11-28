
import "dotenv/config";
import express from "express";
import prisma from "./lib/prisma.js";
import {errorHandler} from "./middleware/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("EverydayOS Backend is running!");
});

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("Health check failed:", error);

    res.status(500).json({
      status: "error",
      database: "disconnected",
    });
  }
});

app.get("/test", (_req, res) => {
  throw new Error("Testing centralized error handling");
});
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
