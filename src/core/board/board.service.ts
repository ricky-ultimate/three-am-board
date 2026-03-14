import { v4 as uuidv4 } from "uuid";
import { Server } from "socket.io";
import { Message } from "./board.types";
import { BOARD_EVENTS, MESSAGE_TTL_MS } from "../../constants/board.constants";
import logger from "../../utils/logger.utils";

const messages: Message[] = [];

export const getActiveMessages = (): Message[] => {
  const now = Date.now();
  return messages.filter((m) => m.expiresAt > now);
};

export const createMessage = (text: string, io: Server): Message => {
  const now = Date.now();

  const message: Message = {
    id: uuidv4(),
    text,
    createdAt: now,
    expiresAt: now + MESSAGE_TTL_MS,
  };

  messages.push(message);

  setTimeout(() => {
    const index = messages.findIndex((m) => m.id === message.id);
    if (index !== -1) messages.splice(index, 1);
    io.emit(BOARD_EVENTS.MESSAGE_EXPIRE, { id: message.id });
    logger(`Message expired: ${message.id}`);
  }, MESSAGE_TTL_MS);

  return message;
};
