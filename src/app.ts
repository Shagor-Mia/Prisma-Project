import express, { Application } from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes";

const app: Application = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/users", userRoutes);

export default app;
