import React, { useState, useRef, useEffect } from "react";
import { 
  FaPaperPlane, 
  FaImage, 
  FaSmile, 
  FaPhone, 
  FaVideo, 
  FaEllipsisV,
  FaChevronLeft,
  FaCheckDouble,
  FaCheck,
  FaTimes,
  FaRobot,
  FaUser,
  FaSeedling,
  FaDollarSign,
  FaShoppingCart,
  FaInfoCircle
} from "react-icons/fa";
import { format } from "date-fns";
import { askAI } from "../services/aiService";
import { getChats, getMessages, sendMessage as sendMessageAPI } from "../services/chatService";
import { getCurrentUser } from "../services/authService";

const Chat = () => {
  // Real chat data from API
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  
  // UI states
  const [input, setInput] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [showAiAssistant, setShowAiAssistant] = useState(false);
  
  // Quick replies
  const [quickReplies, setQuickReplies] = useState([
    "What's the best price?",
    "How to check quality?",
    "Shipping options?",
    "Payment methods?"
  ]);

  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const user = getCurrentUser();

  // Dummy data for UI (since real chats are not fully integrated yet)
  const [aiMessages, setAiMessages] = useState([{
    _id: 1,
    senderId: { _id: "ai", name: "AI Assistant" },
    text: "Hello! I'm your Farm AI Assistant. I can help you with product information, pricing suggestions, farming tips, and market insights. How can I assist you today? 🌱",
    createdAt: new Date(),
    isOwn: false
  }]);

  // Dummy seller messages
  const [sellerMessages, setSellerMessages] = useState([
    {
      _id: 1,
      sender: "seller",
      text: "Hello! I'm Ali from Ali Farms. How can I help you with our fresh mangoes today? 🥭",
      timestamp: new Date(Date.now() - 3600000),
      read: true
    },
    {
      _id: 2,
      sender: "user",
      text: "Hi Ali! I'm interested in your mangoes. What's the minimum order quantity?",
      timestamp: new Date(Date.now() - 1800000),
      read: true,
      isOwn: true
    },
    {
      _id: 3,
      sender: "seller",
      text: "We have a minimum order of 5kg. Would you like to see some pictures of today's harvest?",
      timestamp: new Date(Date.now() - 1200000),
      read: true
    }
  ]);

  const currentSeller = {
    name: "Ali Farms",
    status: "Online",
    category: "Fruits & Vegetables",
    rating: "4.8",
    responseTime: "Usually responds in 5 mins"
  };

  const aiAssistantInfo = {
    name: "Farm AI Assistant",
    status: "Online",
    description: "Your farming and market expert"
  };

  // Determine active chat type
  const activeChat = selectedChat?._id === "ai-assistant" ? "ai" : "seller";

  // AI Assistant Chat (separate from real chats)
  const aiAssistantChat = {
    _id: "ai-assistant",
    isAI: true,
    otherUser: {
      name: "Farm AI Assistant",
      photo: null,
      role: "ai",
      status: "Online"
    },
    messages: []
  };

  // Fetch all chats on mount
  useEffect(() => {
    fetchAllChats();
  }, []);

  // Fetch messages when chat is selected
  useEffect(() => {
    if (selectedChat && selectedChat._id !== "ai-assistant") {
      fetchChatMessages(selectedChat._id);
    }
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchAllChats = async () => {
    try {
      setLoading(true);
      const data = await getChats();
      console.log("Fetched chats:", data);
      
      // Add AI assistant as first chat
      const allChats = [aiAssistantChat, ...(data || [])];
      setChats(allChats);
      
      // Select AI assistant by default
      if (!selectedChat) {
        setSelectedChat(aiAssistantChat);
      }
    } catch (error) {
      console.error("Error fetching chats:", error);
      // Even if API fails, show AI assistant
      setChats([aiAssistantChat]);
      setSelectedChat(aiAssistantChat);
    } finally {
      setLoading(false);
    }
  };

  const fetchChatMessages = async (chatId) => {
    try {
      setLoadingMessages(true);
      const data = await getMessages(chatId);
      console.log("Fetched messages:", data);
      setMessages(data || []);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSend = async () => {
    if (input.trim() === "" && !image) return;
    if (!selectedChat) return;

    const messageText = input.trim();
    setInput("");
    setImage(null);
    setImagePreview(null);

    // AI Assistant Chat
    if (selectedChat._id === "ai-assistant") {
      const userMessage = {
        _id: Date.now(),
        senderId: { _id: user._id, name: user.name },
        text: messageText,
        createdAt: new Date(),
        isOwn: true
      };
      
      setAiMessages(prev => [...prev, userMessage]);
      scrollToBottom();
      setIsAiTyping(true);
      
      try {
        const aiResponse = await askAI(messageText);
        setIsAiTyping(false);
        
        const aiMessage = {
          _id: Date.now() + 1,
          senderId: { _id: "ai", name: "AI Assistant" },
          text: aiResponse.data?.response || aiResponse.response || "I'm here to help!",
          createdAt: new Date(),
          isOwn: false
        };
        
        setAiMessages(prev => [...prev, aiMessage]);
        scrollToBottom();
      } catch (error) {
        console.error("AI Error:", error);
        setIsAiTyping(false);
        
        const errorMessage = {
          _id: Date.now() + 1,
          senderId: { _id: "ai", name: "AI Assistant" },
          text: "I'm having trouble connecting. Please try again!",
          createdAt: new Date(),
          isOwn: false
        };
        
        setAiMessages(prev => [...prev, errorMessage]);
        scrollToBottom();
      }
      return;
    }

    // Real Chat with Seller (use dummy for now if it's the dummy seller)
    if (selectedChat._id === "dummy-seller") {
      const userMessage = {
        _id: Date.now(),
        sender: "user",
        text: messageText,
        timestamp: new Date(),
        read: false,
        isOwn: true
      };
      
      setSellerMessages(prev => [...prev, userMessage]);
      scrollToBottom();
      
      // Simulate seller response
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const sellerMessage = {
          _id: Date.now() + 1,
          sender: "seller",
          text: "Thanks for your message! I'll get back to you shortly.",
          timestamp: new Date(),
          read: true
        };
        setSellerMessages(prev => [...prev, sellerMessage]);
        scrollToBottom();
      }, 1500);
      return;
    }

    // Real Chat with API
    try {
      const receiverId = getOtherUserId(selectedChat);
      if (!receiverId) {
        console.error("No receiver ID found");
        return;
      }

      const messageData = {
        chatId: selectedChat._id,
        receiverId: receiverId,
        text: messageText
      };

      const sentMessage = await sendMessageAPI(messageData);
      
      // Optimistically add the message to UI
      const newMessage = {
        ...sentMessage,
        senderId: { _id: user._id, name: user.name },
        isOwn: true
      };
      
      setMessages(prev => [...prev, newMessage]);
      scrollToBottom();
      
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  const getOtherUserId = (chat) => {
    if (!chat || !chat.members) return null;
    const otherMember = chat.members.find(member => {
      const memberId = member._id || member;
      return memberId !== user._id;
    });
    return otherMember?._id || otherMember;
  };

  const getOtherUser = (chat) => {
    if (chat._id === "ai-assistant") return chat.otherUser;
    if (!chat || !chat.members) return null;
    
    const otherMember = chat.members.find(member => {
      const memberId = member._id || member;
      return memberId !== user._id;
    });
    
    return otherMember;
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImagePreview = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (reply) => {
    setInput(reply);
  };

  const toggleAiAssistant = () => {
    setShowAiAssistant(!showAiAssistant);
    if (!showAiAssistant && selectedChat?._id !== "ai-assistant") {
      // Switch to AI assistant when toggling on
      setSelectedChat(aiAssistantChat);
    }
  };

  const switchChat = (chatType) => {
    if (chatType === "ai") {
      setSelectedChat(aiAssistantChat);
      setShowAiAssistant(true);
    } else {
      // Switch to first real chat if available
      const realChats = chats.filter(c => c._id !== "ai-assistant");
      if (realChats.length > 0) {
        setSelectedChat(realChats[0]);
      } else {
        // If no real chats, create a dummy seller chat
        const dummySellerChat = {
          _id: "dummy-seller",
          otherUser: {
            name: "Ali Farms",
            photo: null,
            role: "seller",
            status: "Online"
          },
          members: []
        };
        setSelectedChat(dummySellerChat);
      }
      setShowAiAssistant(false);
    }
  };

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    if (chat._id === "ai-assistant") {
      setShowAiAssistant(true);
      // Initialize AI messages if empty
      if (aiMessages.length === 0) {
        setAiMessages([{
          _id: 1,
          senderId: { _id: "ai", name: "AI Assistant" },
          text: "Hello! I'm your Farm AI Assistant. I can help you with product information, pricing suggestions, farming tips, and market insights. How can I assist you today? 🌱",
          createdAt: new Date(),
          isOwn: false
        }]);
      }
    } else {
      setShowAiAssistant(false);
      // Real chat - messages will be fetched by useEffect
      if (chat._id !== "dummy-seller") {
        // Will trigger useEffect to fetch messages
      }
    }
  };

  const formatTime = (date) => {
    if (!date) return "";
    try {
      return format(new Date(date), "HH:mm");
    } catch {
      return "";
    }
  };

  // Display messages based on selected chat
  const currentChat = selectedChat?._id === "ai-assistant" ? aiMessages : 
                      selectedChat?._id === "dummy-seller" ? sellerMessages : 
                      messages;
  const isTypingActive = selectedChat?._id === "ai-assistant" ? isAiTyping : isTyping;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col items-center py-4 sm:py-8 px-3 sm:px-6 lg:px-8">
      {/* Chat Container */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] sm:h-[80vh] border border-green-200/60">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <button className="lg:hidden p-2 hover:bg-green-500 rounded-xl transition-colors">
                <FaChevronLeft className="text-lg" />
              </button>
              
              {/* Chat Type Selector */}
              <div className="flex bg-green-500 rounded-2xl p-1">
                <button
                  onClick={() => switchChat("seller")}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeChat === "seller" 
                      ? "bg-white text-green-700 shadow-lg" 
                      : "text-green-100 hover:bg-green-500"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <FaUser className="text-xs" />
                    Seller
                  </div>
                </button>
                <button
                  onClick={() => switchChat("ai")}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeChat === "ai" 
                      ? "bg-white text-green-700 shadow-lg" 
                      : "text-green-100 hover:bg-green-500"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <FaRobot className="text-xs" />
                    AI Assistant
                  </div>
                </button>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl ${
                  activeChat === "seller" ? "bg-green-500" : "bg-purple-500"
                }`}>
                  {activeChat === "seller" ? "👨‍🌾" : "🤖"}
                </div>
                <div>
                  <h2 className="font-bold text-lg sm:text-xl">
                    {activeChat === "seller" ? currentSeller.name : aiAssistantInfo.name}
                  </h2>
                  <div className="flex items-center gap-2 text-green-100 text-sm">
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                    <span>{activeChat === "seller" ? currentSeller.status : aiAssistantInfo.status}</span>
                    <span className="text-green-200">•</span>
                    <span>{activeChat === "seller" ? currentSeller.category : aiAssistantInfo.description}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {activeChat === "seller" && (
              <div className="flex items-center gap-2 sm:gap-4">
                <button className="p-2 sm:p-3 hover:bg-green-500 rounded-xl transition-colors" title="Call Seller">
                  <FaPhone className="text-lg" />
                </button>
                <button className="p-2 sm:p-3 hover:bg-green-500 rounded-xl transition-colors" title="Video Call">
                  <FaVideo className="text-lg" />
                </button>
                <button className="p-2 sm:p-3 hover:bg-green-500 rounded-xl transition-colors">
                  <FaEllipsisV className="text-lg" />
                </button>
              </div>
            )}
          </div>

          {/* Seller Info Bar */}
          {activeChat === "seller" && (
            <div className="mt-3 flex items-center justify-between text-green-100 text-sm">
              <div className="flex items-center gap-4">
                <span>⭐ {currentSeller.rating}</span>
                <span>⚡ {currentSeller.responseTime}</span>
              </div>
              <button className="flex items-center gap-2 bg-green-500 hover:bg-green-400 px-3 py-1 rounded-lg transition-colors">
                <FaShoppingCart className="text-xs" />
                View Products
              </button>
            </div>
          )}
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gradient-to-b from-green-50/30 to-emerald-50/30">
          {currentChat.map((msg, index) => (
            <div
              key={msg._id || msg.id || index}
              className={`flex ${
                msg.sender === "user" || msg.isOwn ? "justify-end" : "justify-start"
              }`}
            >
              <div className="flex flex-col max-w-[85%] sm:max-w-[70%]">
                {(msg.sender === "ai" || msg.senderId?.name === "AI Assistant") && (
                  <div className="flex items-center gap-2 mb-1 px-2">
                    <FaRobot className="text-purple-500 text-sm" />
                    <span className="text-xs text-gray-500 font-medium">AI Assistant</span>
                  </div>
                )}
                <div
                  className={`rounded-3xl p-4 sm:p-5 ${
                    msg.sender === "user" || msg.isOwn
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white rounded-br-xl"
                      : (msg.sender === "ai" || msg.senderId?.name === "AI Assistant")
                      ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-bl-xl"
                      : "bg-white text-gray-800 border border-green-200 rounded-bl-xl shadow-sm"
                  }`}
                >
                  {msg.text && <p className="leading-relaxed">{msg.text}</p>}
                  {msg.image && (
                    <div className="mt-3 relative">
                      <img
                        src={msg.image}
                        alt="uploaded"
                        className="rounded-2xl max-w-full h-auto max-h-64 object-cover"
                      />
                    </div>
                  )}
                </div>
                <div className={`flex items-center gap-2 mt-2 px-2 text-xs text-gray-500 ${
                  msg.sender === "user" || msg.isOwn ? "justify-end" : "justify-start"
                }`}>
                  <span>{formatTime(msg.timestamp || msg.createdAt)}</span>
                  {(msg.sender === "user" || msg.isOwn) && (
                    <span className="text-green-600">
                      {msg.read ? <FaCheckDouble /> : <FaCheck />}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTypingActive && (
            <div className="flex justify-start">
              <div className={`rounded-3xl rounded-bl-xl p-4 shadow-sm ${
                activeChat === "ai" 
                  ? "bg-purple-500 text-white" 
                  : "bg-white border border-green-200"
              }`}>
                <div className="flex space-x-2">
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    activeChat === "ai" ? "bg-white" : "bg-green-400"
                  }`}></div>
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    activeChat === "ai" ? "bg-white" : "bg-green-400"
                  }`} style={{ animationDelay: "0.2s" }}></div>
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    activeChat === "ai" ? "bg-white" : "bg-green-400"
                  }`} style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Replies for AI Chat */}
          {activeChat === "ai" && input === "" && !isAiTyping && (
            <div className="flex flex-wrap gap-2 justify-start mt-4">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReply(reply)}
                  className="bg-white border border-green-200 text-green-700 px-4 py-2 rounded-full text-sm hover:bg-green-50 transition-colors duration-200 shadow-sm"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="px-4 sm:px-6 py-3 border-t border-green-200 bg-green-50/50">
            <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-green-200 shadow-sm">
              <img
                src={imagePreview}
                alt="preview"
                className="w-16 h-16 object-cover rounded-xl"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">Image ready to send</p>
                <p className="text-xs text-gray-500">Click send to share</p>
              </div>
              <button
                onClick={removeImagePreview}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-green-200 bg-white p-4 sm:p-6">
          <div className="flex items-end gap-3">
            <div className="flex gap-1 sm:gap-2">
              <label className="cursor-pointer p-2 sm:p-3 bg-green-100 hover:bg-green-200 transition-all duration-300 rounded-2xl text-green-700 hover:text-green-800">
                <FaImage className="text-lg sm:text-xl" />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
              <button className="p-2 sm:p-3 bg-green-100 hover:bg-green-200 transition-all duration-300 rounded-2xl text-green-700 hover:text-green-800">
                <FaSmile className="text-lg sm:text-xl" />
              </button>
            </div>

            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  activeChat === "seller" 
                    ? "Type your message to seller..." 
                    : "Ask AI Assistant about farming, prices, or market trends..."
                }
                rows="1"
                className="w-full border border-green-200 rounded-2xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 resize-none bg-green-50/50 transition-all duration-300 text-base"
                style={{ minHeight: "50px", maxHeight: "120px" }}
              />
            </div>

            <button
              onClick={handleSend}
              disabled={!input.trim() && !imagePreview}
              className={`p-3 sm:p-4 rounded-2xl transition-all duration-300 shadow-lg ${
                input.trim() || imagePreview
                  ? activeChat === "ai"
                    ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white hover:shadow-xl hover:scale-105"
                    : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:shadow-xl hover:scale-105"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <FaPaperPlane className="text-lg sm:text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Assistant Toggle Button */}
      <button
        onClick={toggleAiAssistant}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          activeChat === "ai" 
            ? "bg-purple-600 hover:bg-purple-700 text-white" 
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
        title="AI Farming Assistant"
      >
        <FaRobot className="text-xl" />
      </button>

      {/* AI Assistant Quick Actions */}
      {showAiAssistant && activeChat === "ai" && (
        <div className="fixed bottom-20 right-6 bg-white rounded-2xl shadow-2xl border border-green-200 p-4 w-64">
          <div className="flex items-center gap-2 mb-3">
            <FaRobot className="text-purple-500" />
            <span className="font-semibold text-gray-800">AI Assistant</span>
          </div>
          <div className="space-y-2">
            <button 
              onClick={() => handleQuickReply("What are current market prices for wheat?")}
              className="w-full text-left p-3 rounded-xl hover:bg-purple-50 transition-colors border border-purple-100"
            >
              <div className="flex items-center gap-2">
                <FaDollarSign className="text-purple-500 text-sm" />
                <span className="text-sm">Market Prices</span>
              </div>
            </button>
            <button 
              onClick={() => handleQuickReply("Give me farming tips for better yield")}
              className="w-full text-left p-3 rounded-xl hover:bg-purple-50 transition-colors border border-purple-100"
            >
              <div className="flex items-center gap-2">
                <FaSeedling className="text-purple-500 text-sm" />
                <span className="text-sm">Farming Tips</span>
              </div>
            </button>
            <button 
              onClick={() => handleQuickReply("How to check product quality?")}
              className="w-full text-left p-3 rounded-xl hover:bg-purple-50 transition-colors border border-purple-100"
            >
              <div className="flex items-center gap-2">
                <FaInfoCircle className="text-purple-500 text-sm" />
                <span className="text-sm">Quality Guide</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


export default Chat