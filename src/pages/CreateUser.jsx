import React from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import { createUser } from "../api";


export default function CreateUser() {
  const nav = useNavigate();

  async function handleCreate(data) {
    const res = await createUser(data);

    // Save new user in localStorage so it's visible after navigation
    const stored = JSON.parse(localStorage.getItem("localUsers") || "[]");
    const newUser = { ...res.data, id: Date.now() }; // give unique local id
    stored.push(newUser);
    localStorage.setItem("localUsers", JSON.stringify(stored));

    alert("User created (simulated). It will appear in the list!");
    nav("/");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4 text-center">Create User</h1>
      <UserForm onSubmit={handleCreate} submitText="Create" />
    </div>
  );
}
