// src/controllers/chatController.js
import Chat from "../models/Chat.js";

// create chat (or return existing between two users)
export const createChat = async (req, res) => {
  try {
    const { receiverId } = req.body;
    const senderId = req.user._id;

    if (!receiverId) return res.status(400).json({ message: "receiverId required" });

    // look for existing chat with both members
    let chat = await Chat.findOne({ members: { $all: [senderId, receiverId] } });

    if (!chat) {
      chat = await Chat.create({ members: [senderId, receiverId] });
    }

    return res.status(200).json(chat);
  } catch (err) {
    return res.status(500).json({ message: "Server Error", error: err.message });
  }
};

export const getChats = async (req, res) => {
  try {
    const userId = req.user._id;
    const chats = await Chat.find({ members: { $in: [userId] } })
      .populate("members", "name email role photo")
      .sort({ updatedAt: -1 });

    res.status(200).json(chats);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};
