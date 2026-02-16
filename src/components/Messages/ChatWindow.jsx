// Chat Window Component
// Main chat display area

import React, { useState, useEffect, useRef } from "react";
import {
  FaPhone,
  FaVideo,
  FaEllipsisV,
  FaPaperclip,
  FaSmile,
  FaPaperPlane,
} from "react-icons/fa";
import messageService from "../../services/messageService";
import MessageInput from "./MessageInput";
import "./styles/Messages.css";

const ChatWindow = ({ chat, currentUser }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const data = await messageService.getMessages(chat.id);
        setMessages(data);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();

    // Scroll to bottom
    scrollToBottom();
  }, [chat.id]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (content, attachments = []) => {
    try {
      const message = await messageService.sendMessage(chat.id, {
        content,
        attachments,
      });

      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <h2>{chat.participantName}</h2>
          {chat.online && <span className="online-status">Online</span>}
        </div>

        <div className="chat-header-actions">
          <button title="Call">
            <FaPhone />
          </button>
          <button title="Video call">
            <FaVideo />
          </button>
          <button title="More options">
            <FaEllipsisV />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.senderId === currentUser.id ? "sent" : "received"}`}
          >
            {message.senderId !== currentUser.id && (
              <img
                src={chat.participantAvatar}
                alt=""
                className="message-avatar"
              />
            )}

            <div className="message-content">
              <p className="message-text">{message.content}</p>
              <p className="message-time">
                {new Date(message.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <MessageInput onSend={handleSendMessage} />
    </div>
  );
};

export default ChatWindow;
