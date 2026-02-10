# Real-Time Chat App (WebSocket + React + TypeScript)

A simple real-time chat application where users can join rooms and exchange messages instantly using **WebSockets**.

This project demonstrates a full-stack setup with:

* **WebSocket backend (Node.js + ws)**
* **React + TypeScript frontend**
* **Room-based messaging**
* **Real-time communication**

---

## Features

* Join or create chat rooms using a room ID
* Real-time messaging using WebSockets
* Messages are visible only to users in the same room
* Lightweight architecture (no database)
* Component-based React UI
* Tailwind CSS styling
* TypeScript on both frontend and backend

---

## Tech Stack

### Frontend

* React
* TypeScript
* React Router
* Tailwind CSS
* Native WebSocket API

### Backend

* Node.js
* TypeScript
* `ws` (WebSocket library)

---

## Project Structure

```
chat-app/
│
├── backend/
│   └── server.ts
│
├── frontend/
│   ├── components/
│   │   ├── ChatRoomMessageInputBox.tsx
│   │   ├── ChatRoomSendChatButton.tsx
│   │   ├── JoinRoomButton.tsx
│   │   └── JoinRoomInputBox.tsx
│   │
│   ├── pages/
│   │   ├── joinRoom.tsx
│   │   └── chatRoom.tsx
│   │
│   └── App.tsx
│
└── README.md
```

---

## How It Works

### 1. Join Flow

1. User enters a **Room ID**
2. App navigates to:

```
/chat?room=<roomId>
```

3. Chat page reads the room from query parameters

---

### 2. WebSocket Connection

When the chat page loads:

* Connects to:

```
ws://localhost:8080
```

* Sends a **join** request:

```json
{
  "type": "join",
  "payload": {
    "roomId": "red"
  }
}
```

---

### 3. Sending Messages

When user clicks **Send**:

```json
{
  "type": "chat",
  "payload": {
    "roomId": "red",
    "message": "Hello!"
  }
}
```

The backend broadcasts the message to all sockets in that room.

---

## Backend Details

* Runs on **port 8080**
* Maintains rooms in memory:

```
Map<string, WebSocket[]>
```

Example:

```
"red" → [socket1, socket2]
```

### Behavior

* Creates room if it doesn't exist
* Adds users to existing rooms
* Broadcasts messages to all users in the room


---

## Frontend Architecture

### Pages

#### `joinRoom`

* Input for room ID
* Redirects to chat page

#### `chatRoom`

* Establishes WebSocket connection
* Sends join request once
* Displays incoming messages
* Allows sending new messages

---

### Components

**Join Page**

* `InputBoxToJoinRoom`
* `ButtonToJoinRoom`

**Chat Page**

* `InputBoxForMessage`
* `SendChat`

All components are presentational and receive event handlers via props.

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone git@github.com:ManasviKumar19/Chat-app-WebSocket-React-Typescript.git
cd chat-app
```

---

## Backend Setup

### Install dependencies

```bash
cd backend
npm install
npm install ws
```

### Run server

```bash
npx ts-node server.ts
```

Server runs at:

```
ws://localhost:8080
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

(or your configured dev port)

---

## Usage

1. Open the app in two browser tabs
2. Enter the same **Room ID**
3. Start chatting in real-time


---

## Learning Goals

This project demonstrates:

* WebSocket fundamentals
* Real-time client-server communication
* React state management with sockets
* TypeScript event typing
* Room-based pub/sub pattern

