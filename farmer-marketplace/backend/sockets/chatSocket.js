// src/sockets/chatSocket.js
import jwt from "jsonwebtoken";
import Message from "../models/Message.js";
import Chat from "../models/Chat.js";

export const initChatSocket = (io) => {
  io.on("connection", (socket) => {
    // Expect token in handshake auth: { token }
    const { token } = socket.handshake.auth || {};
    if (!token) {
      socket.disconnect(true);
      return;
    }

    let userId;
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      userId = decoded.id;
    } catch (err) {
      socket.disconnect(true);
      return;
    }

    // store userId on socket for reference
    socket.userId = userId;
    console.log("Socket connected:", socket.id, "user:", userId);

    // Join rooms - client should emit 'join_chat' with chatId to join a chat room
    socket.on("join_chat", (chatId) => {
      socket.join(String(chatId));
    });

    // Sending message via socket
    socket.on("send_message", async (data, ack) => {
      // data: { chatId, receiverId, text }
      try {
        const { chatId, receiverId, text } = data;
        if (!chatId || !receiverId || !text) {
          if (ack) ack({ status: "error", message: "Missing fields" });
          return;
        }

        const message = await Message.create({
          chatId,
          senderId: userId,
          receiverId,
          text,
        });

        // update chat
        await Chat.findByIdAndUpdate(chatId, { lastMessage: text, updatedAt: new Date() });

        // emit to room
        io.to(String(chatId)).emit("receive_message", {
          _id: message._id,
          chatId,
          senderId: userId,
          receiverId,
          text,
          createdAt: message.createdAt,
        });

        if (ack) ack({ status: "ok", message: "sent", data: message });
      } catch (err) {
        if (ack) ack({ status: "error", message: err.message });
      }
    });

    // Editing a message via socket
    socket.on("edit_message", async (data, ack) => {
      // data: { messageId, text }
      try {
        const { messageId, text } = data;
        const message = await Message.findById(messageId);
        if (!message) return ack?.({ status: "error", message: "Not found" });
        if (message.senderId.toString() !== userId) return ack?.({ status: "error", message: "Unauthorized" });

        message.text = text;
        message.edited = true;
        await message.save();

        io.to(String(message.chatId)).emit("message_edited", { id: message._id, text, edited: true, updatedAt: message.updatedAt });
        ack?.({ status: "ok" });
      } catch (err) {
        ack?.({ status: "error", message: err.message });
      }
    });

    // Deleting a message via socket
    socket.on("delete_message", async (data, ack) => {
      // data: { messageId }
      try {
        const { messageId } = data;
        const message = await Message.findById(messageId);
        if (!message) return ack?.({ status: "error", message: "Not found" });
        if (message.senderId.toString() !== userId) return ack?.({ status: "error", message: "Unauthorized" });

        const chatId = message.chatId;
        await message.deleteOne();

        io.to(String(chatId)).emit("message_deleted", { id: messageId });
        ack?.({ status: "ok" });
      } catch (err) {
        ack?.({ status: "error", message: err.message });
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
};
