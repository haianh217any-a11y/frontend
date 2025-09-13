import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getWorkflowSteps,
  getWorkflowStep,
  updateStepStatus,
  getUserProgress,
  updateUserProgress,
  lovableIntegration,
} from "./routes/workflow";

export function createServer() {
  const app = express();

  // Middleware
  app.use(
    cors({
      origin: [
        "http://localhost:3000",
        "http://localhost:8080",
        "https://lovable.dev",
        /^https:\/\/.*\.lovable\.dev$/,
        /^https:\/\/.*\.projects\.builder\.codes$/,
      ],
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "x-user-id"],
    }),
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Workflow API routes
  app.get("/api/workflow/steps", getWorkflowSteps);
  app.get("/api/workflow/steps/:id", getWorkflowStep);
  app.put("/api/workflow/steps/:id/status", updateStepStatus);
  app.get("/api/workflow/progress/:userId", getUserProgress);
  app.post("/api/workflow/progress", updateUserProgress);
  app.post("/api/workflow/lovable-integration", lovableIntegration);

  return app;
}
