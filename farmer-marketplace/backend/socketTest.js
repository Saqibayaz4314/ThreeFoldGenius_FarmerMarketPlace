import { io } from "socket.io-client";

const SERVER_URL = "http://localhost:5000";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZWVhZTJlNjdiNmVjMDdjZTgxZTI0OCIsImlhdCI6MTc2MDQ3NjkyOSwiZXhwIjoxNzYxMDgxNzI5fQ.tmRruWQkSHs0tvFxD47KcpAyMjUftvDr7RBq3fhhpSU"; // from login/register

// Create socket connection with token in handshake.auth
const socket = io(SERVER_URL, {
  auth: {
    token: TOKEN,
  },
  transports: ["websocket"], // force websocket to avoid polling disconnects
});

socket.on("connect", () => {
  console.log("✅ Connected to server:", socket.id);

  // Join a chat room (replace chatId with an existing chat ID from your DB)
  const chatId = "68eeae2e67b6ec07ce81e248";
  socket.emit("join_chat", chatId);
  console.log(`📡 Joined chat room: ${chatId}`);

  // Send a test message
  socket.emit(
    "send_message",
    {
      chatId,
      receiverId: "68eec0dba58cc99f69275a2b", // replace with real receiver ID
      text: "Hello former bhai kese ho!",
    },
    (ack) => {
      console.log("📨 Ack from server:", ack);
    }
  );
});

// When message is received from server
socket.on("receive_message", (msg) => {
  console.log("📩 New message received:", msg);
});

socket.on("message_edited", (data) => {
  console.log("✏️ Message edited:", data);
});

socket.on("message_deleted", (data) => {
  console.log("🗑️ Message deleted:", data);
});

// Handle disconnect or errors
socket.on("disconnect", (reason) => {
  console.log("❌ Disconnected. Reason:", reason);
});

socket.on("connect_error", (err) => {
  console.error("🚨 Connection error:", err.message);
});
