import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../api";
import Loader from "../components/Loader";
import UserList from "../components/UserList";

/**
 * Home page: lists users, allows delete
 */
export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    async function loadUsers() {
      try {
        const res = await fetchUsers();

        if (!mounted) return;

        const local = JSON.parse(localStorage.getItem("localUsers") || "[]");
        // combine local users on top
        setUsers([...local, ...res.data]);
      } catch (err) {
        console.error("Fetch failed:", err);
        if (mounted) {
          setError(
            "Failed to load users. Please check your connection and try again."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadUsers();
    return () => (mounted = false);
  }, []);

  async function handleDelete(id) {
    if (!confirm("User Deleted Successfully"))
      return;

    setDeletingId(id);
    setError(null);

    try {
      const res = await deleteUser(id);
      if (res.status !== 200) throw new Error("API failed to delete user.");

      setUsers((prev) => prev.filter((u) => u.id !== id));

      // also update local storage
      const stored = JSON.parse(localStorage.getItem("localUsers") || "[]");
      const updatedLocal = stored.filter((u) => u.id !== id);
      localStorage.setItem("localUsers", JSON.stringify(updatedLocal));
    } catch (err) {
      console.error(err);
      setError("Failed to delete user. Please try again later.");
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) return <Loader text="Fetching users..." />;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="relative flex items-center justify-center">
        <h1 className="text-2xl font-semibold text-center">Users</h1>
        {error && (
          <div className="absolute right-0 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
      </div>

      <UserList users={users} onDelete={handleDelete} />

      {deletingId && (
        <div className="text-sm text-gray-500 mt-2">
          Deleting user id {deletingId}...
        </div>
      )}
    </div>
  );
}
