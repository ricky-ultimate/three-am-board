import { Server, Socket } from "socket.io";
import { createMessage, getActiveMessages } from "./board.service";
import { BOARD_EVENTS, MAX_MESSAGE_LENGTH } from "../../constants/board.constants";
import logger from "../../utils/logger.utils";

export const initBoardGateway = (io: Server): void => {
  io.on("connection", (socket: Socket) => {
    logger(`Client connected: ${socket.id}`);

    socket.emit(BOARD_EVENTS.BOARD_INIT, getActiveMessages());

    socket.on(BOARD_EVENTS.MESSAGE_SEND, (payload: { text: unknown }) => {
      if (!payload || typeof payload.text !== "string") return;

      const text = payload.text.trim();
      if (!text || text.length > MAX_MESSAGE_LENGTH) return;

      const message = createMessage(text, io);
      io.emit(BOARD_EVENTS.MESSAGE_NEW, message);
      logger(`Message broadcast: ${message.id}`);
    });

    socket.on("disconnect", () => {
      logger(`Client disconnected: ${socket.id}`);
    });
  });
};
