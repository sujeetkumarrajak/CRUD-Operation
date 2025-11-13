import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateUser from "./pages/CreateUser";
import EditUser from "./pages/EditUser";

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl text-[#B2431F]">User Manager</Link>
          <nav className="space-x-3">
            <Link to="/" className="px-3 py-2 rounded hover:bg-gray-100">Home</Link>
            <Link to="/create" className="px-3 py-2 bg-[#B2431F] text-white rounded hover:opacity-90">Create User</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </main>
    </div>
  );
}
