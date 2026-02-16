// Message Input Component
// Text input for sending messages

import React, { useState } from "react";
import { FaPaperclip, FaSmile, FaPaperPlane } from "react-icons/fa";
import "./styles/Messages.css";

const MessageInput = ({ onSend, disabled = false }) => {
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message, attachments);
      setMessage("");
      setAttachments([]);
    }
  };

  const handleAttachFile = (e) => {
    const files = Array.from(e.target.files);
    setAttachments((prev) => [...prev, ...files]);
  };

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <div className="input-actions">
        <label className="action-btn" title="Attach file">
          <FaPaperclip />
          <input
            type="file"
            multiple
            onChange={handleAttachFile}
            style={{ display: "none" }}
          />
        </label>
        <button type="button" className="action-btn" title="Emoji">
          <FaSmile />
        </button>
      </div>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        disabled={disabled}
        className="text-input"
      />

      <button
        type="submit"
        disabled={!message.trim() || disabled}
        className="send-btn"
        title="Send"
      >
        <FaPaperPlane />
      </button>
    </form>
  );
};

export default MessageInput;
