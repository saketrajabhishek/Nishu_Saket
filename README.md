# Simplified Scalable React Q&A App (Frontend + Backend)

This refactored version reduces the API surface to **2 REST endpoints** + **WebSockets for realtime**. Moderator manages questions at creation; participants only join via `roomId` and answer the *current* question.

---

## backend/server.js

```js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// In-memory room store
const rooms = new Map();

// Create a new room with moderator-supplied questions
app.post('/api/rooms', (req, res) => {
  const { questions = [] } = req.body || {};
  if (!Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ error: 'questions must be non-empty array' });
  }
  const roomId = uuidv4().slice(0, 8);
  const room = {
    id: roomId,
    joinCode: roomId.toUpperCase(),
    questions: questions.map((text, idx) => ({
      id: uuidv4(),
      index: idx,
      text,
      answers: [],
      discussions: []
    })),
    currentQuestionIndex: 0,
    createdAt: Date.now()
  };
  rooms.set(roomId, room);
  res.json(room);
});

// Submit answer for current question
app.post('/api/rooms/:roomId/answer', (req, res) => {
  const { roomId } = req.params;
  const { userName = 'Anonymous', text } = req.body || {};
  const room = rooms.get(roomId);
  if (!room) return res.status(404).json({ error: 'room not found' });
  const q = room.questions[room.currentQuestionIndex];
  const answer = { id: uuidv4(), userName, text, createdAt: Date.now() };
  q.answers.push(answer);
  io.to(roomId).emit('answer:added', { questionId: q.id, answer });
  res.json(answer);
});

// --- Socket.IO for realtime ---
io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('join-room', ({ roomId, userName }) => {
    const room = rooms.get(roomId);
    if (!room) return socket.emit('error', 'room-not-found');
    socket.join(roomId);
    socket.data.userName = userName;
    socket.emit('room:state', room);
  });

  // Moderator advances question
  socket.on('room:next', ({ roomId }) => {
    const room = rooms.get(roomId);
    if (!room) return;
    if (room.currentQuestionIndex + 1 < room.questions.length) {
      room.currentQuestionIndex += 1;
      io.to(roomId).emit('room:state', room);
    }
  });

  // Realtime discussion messages
  socket.on('discussion:message', ({ roomId, text }) => {
    const room = rooms.get(roomId);
    if (!room) return;
    const q = room.questions[room.currentQuestionIndex];
    const msg = { id: uuidv4(), userName: socket.data.userName || 'Anonymous', text, createdAt: Date.now() };
    q.discussions.push(msg);
    io.to(roomId).emit('discussion:new', { questionId: q.id, msg });
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Server running on', PORT));
```

---

## frontend/src/api.js

```js
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function createRoom(questions) {
  const res = await fetch(`${API_BASE}/api/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questions })
  });
  return res.json();
}

export async function submitAnswer(roomId, payload) {
  const res = await fetch(`${API_BASE}/api/rooms/${roomId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}
```

---

## frontend/src/components/ModeratorDashboard.jsx

```jsx
import React, { useState } from 'react';
import { createRoom } from '../api';

export default function ModeratorDashboard({ onRoomCreated }) {
  const [questions, setQuestions] = useState(['']);

  function handleAdd() {
    setQuestions([...questions, '']);
  }
  function handleChange(idx, val) {
    setQuestions(questions.map((q,i)=>i===idx?val:q));
  }
  function handleRemove(idx) {
    setQuestions(questions.filter((_,i)=>i!==idx));
  }

  async function handleCreate() {
    const nonEmpty = questions.filter(q => q.trim() !== '');
    const room = await createRoom(nonEmpty);
    onRoomCreated(room);
  }

  return (
    <div className="p-4 space-y-2">
      <h2 className="font-bold text-xl">Moderator Dashboard</h2>
      {questions.map((q,idx)=>(
        <div key={idx} className="flex gap-2">
          <input value={q} onChange={e=>handleChange(idx,e.target.value)} className="border p-2 flex-1" placeholder={`Question ${idx+1}`} />
          <button className="bg-red-500 text-white px-2 rounded" onClick={()=>handleRemove(idx)}>X</button>
        </div>
      ))}
      <button onClick={handleAdd} className="bg-gray-300 px-3 py-1 rounded">+ Add Question</button>
      <button onClick={handleCreate} className="bg-blue-600 text-white px-4 py-2 rounded">Create Room</button>
    </div>
  );
}
```

---

## frontend/src/components/ParticipantView.jsx

```jsx
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { submitAnswer } from '../api';

export default function ParticipantView({ room, userName }) {
  const [socket, setSocket] = useState(null);
  const [current, setCurrent] = useState(room);
  const [answer, setAnswer] = useState('');
  const [discussion, setDiscussion] = useState('');

  useEffect(() => {
    const s = io('http://localhost:4000');
    s.emit('join-room', { roomId: room.id, userName });
    s.on('room:state', (r) => setCurrent(r));
    s.on('answer:added', ({ questionId, answer }) => {
      setCurrent(prev => {
        const newRoom = { ...prev };
        const q = newRoom.questions.find(q => q.id === questionId);
        q.answers = [...q.answers, answer];
        return newRoom;
      });
    });
    s.on('discussion:new', ({ questionId, msg }) => {
      setCurrent(prev => {
        const newRoom = { ...prev };
        const q = newRoom.questions.find(q => q.id === questionId);
        q.discussions = [...q.discussions, msg];
        return newRoom;
      });
    });
    setSocket(s);
    return () => s.disconnect();
  }, [room.id, userName]);

  if (!current) return <div>Loading…</div>;

  const q = current.questions[current.currentQuestionIndex];

  async function handleSubmit() {
    await submitAnswer(current.id, { userName, text: answer });
    setAnswer('');
  }

  function handleDiscuss() {
    if (discussion.trim() !== '') {
      socket.emit('discussion:message', { roomId: current.id, text: discussion });
      setDiscussion('');
    }
  }

  return (
    <div className="p-4">
      <h2 className="font-bold text-xl mb-2">{q.text}</h2>
      <div className="mb-4">
        <input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Your answer" className="border p-2 w-full" />
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1 rounded mt-2">Submit Answer</button>
      </div>
      <h3 className="font-semibold">Answers</h3>
      <ul className="list-disc pl-5 mb-4">
        {q.answers.map(a => <li key={a.id}><b>{a.userName}:</b> {a.text}</li>)}
      </ul>
      <h3 className="font-semibold">Discussion</h3>
      <div>
        <input value={discussion} onChange={e=>setDiscussion(e.target.value)} placeholder="Say something" className="border p-2 w-full" />
        <button onClick={handleDiscuss} className="bg-green-600 text-white px-3 py-1 rounded mt-2">Send</button>
      </div>
      <div className="mt-2 space-y-1">
        {q.discussions.map(m => (
          <div key={m.id} className="text-sm"><b>{m.userName}:</b> {m.text}</div>
        ))}
      </div>
    </div>
  );
}
```

---

## frontend/src/App.jsx

```jsx
import React, { useState } from 'react';
import ModeratorDashboard from './components/ModeratorDashboard';
import ParticipantView from './components/ParticipantView';

export default function App() {
  const [room, setRoom] = useState(null);
  const [userName, setUserName] = useState('User' + Math.floor(Math.random()*1000));

  if (!room) {
    return (
      <div className="p-6">
        <label className="block mb-2">Display name</label>
        <input value={userName} onChange={e=>setUserName(e.target.value)} className="border p-2 mb-4" />
        <ModeratorDashboard onRoomCreated={setRoom} />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-4">Room ID: <b>{room.id}</b></div>
      <ParticipantView room={room} userName={userName} />
    </div>
  );
}
```

---

✅ Now the app has just **two endpoints** (`/api/rooms` and `/api/rooms/:roomId/answer`), with **all live updates handled by Socket.IO**. Moderator creates questions once; participants only join with the `roomId` and interact with the *current* question.
