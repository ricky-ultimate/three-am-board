# 3 AM Board — Backend

Anonymous, ephemeral public message board. Posts self-destruct after 60 seconds. No database, no accounts, no history.

## Tech

- Node.js / TypeScript
- Express
- Socket.io

## Setup
```bash
npm install
npm run dev
```

Server runs on `http://localhost:5001` by default.

## Socket Events

| Event | Direction | Payload | Description |
|---|---|---|---|
| `board:init` | server → client | `Message[]` | Sent on connection with current active messages |
| `message:send` | client → server | `{ text: string }` | Submit a new message |
| `message:new` | server → client | `Message` | Broadcast when a new message is posted |
| `message:expire` | server → client | `{ id: string }` | Broadcast when a message's 60s TTL elapses |

## Message Shape
```ts
{
  id: string;
  text: string;
  createdAt: number;
  expiresAt: number;
}
```

## Constraints

- Max message length: 280 characters
- Message TTL: 60 seconds
- No persistence — server restart clears all state

## Health Check
```
GET /health → { status: "ok" }
```
