export const MESSAGE_TTL_MS = 60_000;

export const BOARD_EVENTS = {
  BOARD_INIT: "board:init",
  MESSAGE_NEW: "message:new",
  MESSAGE_SEND: "message:send",
  MESSAGE_EXPIRE: "message:expire",
} as const;

export const MAX_MESSAGE_LENGTH = 280;
