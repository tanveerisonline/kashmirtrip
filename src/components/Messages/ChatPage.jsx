// Chat Page Component
// Main messaging interface with list and chat window

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaSearch, FaPlus, FaEllipsisV } from "react-icons/fa";
import messageService from "../../services/messageService";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Messages.css";

const ChatPage = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const data = await messageService.getChats();
        setChats(data);

        // Calculate unread count
        const count = data.reduce(
          (sum, chat) => sum + (chat.unreadCount || 0),
          0
        );
        setUnreadCount(count);

        // Select first chat by default
        if (data.length > 0) {
          setSelectedChat(data);
        }
      } catch (error) {
        console.error("Failed to fetch chats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();

    // Refresh chats every 10 seconds
    const interval = setInterval(fetchChats, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredChats = chats.filter((chat) =>
    chat.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="chat-page">
      <div className="container-fluid">
        <div className="chat-layout">
          {/* Sidebar - Chat List */}
          <aside className="chat-sidebar">
            <div className="sidebar-header">
              <h2>Messages</h2>
              <button className="new-chat-btn" title="Start new chat">
                <FaPlus />
              </button>
            </div>

            {/* Search */}
            <div className="chat-search">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Unread Badge */}
            {unreadCount > 0 && (
              <div className="unread-badge">{unreadCount} unread</div>
            )}

            {/* Chat List */}
            <ChatList
              chats={filteredChats}
              selectedChat={selectedChat}
              onSelectChat={setSelectedChat}
            />
          </aside>

          {/* Main - Chat Window */}
          <main className="chat-main">
            {selectedChat ? (
              <ChatWindow chat={selectedChat} currentUser={user} />
            ) : (
              <div className="no-chat-selected">
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
