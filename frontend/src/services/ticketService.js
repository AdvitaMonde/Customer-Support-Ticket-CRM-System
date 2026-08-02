import api from "./api";

export const createTicket = (payload) =>
  api.post("/tickets", payload).then((r) => r.data.data);

export const getTickets = (params) =>
  api.get("/tickets", { params }).then((r) => r.data);

export const getTicketById = (id) =>
  api.get(`/tickets/${id}`).then((r) => r.data.data);

export const updateTicket = (id, payload) =>
  api.put(`/tickets/${id}`, payload).then((r) => r.data.data);

export const deleteTicket = (id) => api.delete(`/tickets/${id}`).then((r) => r.data);

export const addNote = (id, note) =>
  api.post(`/tickets/${id}/notes`, { note }).then((r) => r.data.data);

export const getDashboardStats = () =>
  api.get("/dashboard/stats").then((r) => r.data.data);
