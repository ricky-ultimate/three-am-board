import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { ENV } from "./constants/env";
import logger from "./utils/logger.utils";
import { initBoardGateway } from "./core/board/board.gateway";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

initBoardGateway(io);

httpServer.listen(ENV.PORT, () => {
  logger(`Server running on port ${ENV.PORT}`);
});
