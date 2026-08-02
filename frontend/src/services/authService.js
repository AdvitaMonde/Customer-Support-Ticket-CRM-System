import api from "./api";

export const syncUserWithBackend = (endpoint, payload = {}) =>
  api.post(`/auth/${endpoint}`, payload).then((r) => r.data.data);

export const fetchProfile = () => api.get("/auth/profile").then((r) => r.data.data);

export const updateProfile = (payload) =>
  api.put("/auth/profile", payload).then((r) => r.data.data);

export const fetchAgents = () => api.get("/auth/agents").then((r) => r.data.data);
