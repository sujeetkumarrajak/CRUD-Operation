import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// fetch users
export const fetchUsers = () => api.get("/users");

// get user by id
export const fetchUser = (id) => api.get(`/users/${id}`);

// create (POST) returns created object from placeholder
export const createUser = (data) => api.post("/users", data);

// update (PUT)
export const updateUser = (id, data) => api.put(`/users/${id}`, data);

// delete
export const deleteUser = (id) => api.delete(`/users/${id}`);
