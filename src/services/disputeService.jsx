import React from 'react';

// Location: src/services/disputeService.js
import api from "./api";

const disputeService = {
  getDisputes: (params) => api.get("/disputes", { params }),
  getDisputeDetail: (id) => api.get(`/disputes/${id}`),
  createDispute: (data) => api.post("/disputes", data),
  addDisputeMessage: (id, message) =>
    api.post(`/disputes/${id}/messages`, { message }),
};

export default disputeService;
