import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import { fetchUser, updateUser } from "../api";
import Loader from "../components/Loader";

export default function EditUser() {
  const { id } = useParams();
  const nav = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      setLoading(true);
      setError(null);

      try {
        // 1️⃣ Try to get user from localStorage first
        const localUsers = JSON.parse(
          localStorage.getItem("localUsers") || "[]"
        );
        const localUser = localUsers.find((u) => String(u.id) === String(id));

        if (localUser) {
          setUser(localUser);
          return; // ✅ stop here, don't fetch from API
        }

        // 2️⃣ If not found locally, try API
        const res = await fetchUser(id);
        if (mounted) setUser(res.data);
      } catch (err) {
        console.error(err);
        if (mounted)
          setError("Failed to fetch user. It may be a locally created user.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadUser();
    return () => (mounted = false);
  }, [id]);

  async function handleUpdate(values) {
    try {
      const isLocalUser = Number(id) > 10; // local users have fake IDs

      if (isLocalUser) {
        // 🔹 Update in localStorage only
        const stored = JSON.parse(localStorage.getItem("localUsers") || "[]");
        const updatedLocal = stored.map((u) =>
          String(u.id) === String(id) ? { ...u, ...values } : u
        );
        localStorage.setItem("localUsers", JSON.stringify(updatedLocal));

        alert("Local user updated successfully!");
        nav("/");
        return;
      }

      // 🔹 API user (IDs 1–10): perform simulated PUT request
      const res = await updateUser(id, { ...user, ...values });
      if (res.status !== 200) throw new Error("PUT request failed.");

      // ✅ Save a copy of updated API user locally for persistence
      const stored = JSON.parse(localStorage.getItem("localUsers") || "[]");
      const existing = stored.find((u) => String(u.id) === String(id));

      if (!existing) {
        stored.push({ id: Number(id), ...values });
        localStorage.setItem("localUsers", JSON.stringify(stored));
      }

      alert("User updated successfully!");
      nav("/");
    } catch (err) {
      console.error(err);
      alert("Failed to update user. Please try again later.");
    }
  }

  if (loading) return <Loader />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!user) return <div className="text-gray-600">User not found.</div>;

  const initialValues = {
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
  };

  return (
    <div className="flex justify-center items-center bg-gray-50">
      <div>
        <h1 className="text-2xl font-semibold mb-4 text-center">Edit User</h1>
        <UserForm
          initialValues={initialValues}
          onSubmit={handleUpdate}
          submitText="Update"
        />
      </div>
    </div>
  );
}
