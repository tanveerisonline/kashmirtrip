// Chat List Component
// List of all chat conversations

import React from "react";
import { formatTimeAgo } from "../../utils/formatters";
import "./styles/Messages.css";

const ChatList = ({ chats, selectedChat, onSelectChat }) => {
  return (
    <div className="chat-list">
      {chats.length === 0 ? (
        <p className="empty-chats">No conversations yet</p>
      ) : (
        chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-list-item ${selectedChat?.id === chat.id ? "active" : ""}`}
            onClick={() => onSelectChat(chat)}
          >
            <div className="chat-avatar">
              <img src={chat.participantAvatar} alt={chat.participantName} />
              {chat.online && <div className="online-indicator" />}
            </div>

            <div className="chat-info">
              <h3>{chat.participantName}</h3>
              <p className="last-message">{chat.lastMessage}</p>
            </div>

            <div className="chat-meta">
              <p className="time">{formatTimeAgo(chat.lastMessageTime)}</p>
              {chat.unreadCount > 0 && (
                <div className="unread-indicator">{chat.unreadCount}</div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ChatList;
