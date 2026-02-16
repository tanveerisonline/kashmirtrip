// Location: src/services/messageService.js
import io from "socket.io-client";
import api from "./api";
import { ENV } from "../config/env";

const SOCKET_URL = ENV.SOCKET_URL;

class MessageService {
  constructor() {
    this.socket = null;
  }

  connect() {
    this.socket = io(SOCKET_URL, {
      auth: {
        token: localStorage.getItem("authToken"),
      },
    });
  }

  getChats() {
    return api.get("/messages/chats");
  }

  getMessages(chatId) {
    return api.get(`/messages/chats/${chatId}`);
  }

  sendMessage(chatId, data) {
    return api.post(`/messages/chats/${chatId}/messages`, data);
  }

  onMessage(callback) {
    if (this.socket) {
      this.socket.on("new_message", callback);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}

export default new MessageService();
