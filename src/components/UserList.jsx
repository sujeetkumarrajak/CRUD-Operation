import React from "react";
import { Link } from "react-router-dom";

/**
 * UserList
 * - users: array of user objects
 * - onDelete: function(userId) -> triggered when user clicks delete
 * - loading / error optional UI handled outside
 */
export default function UserList({ users = [], onDelete }) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm">Name</th>
            <th className="px-4 py-3 text-left text-sm hidden sm:table-cell">Email</th>
            <th className="px-4 py-3 text-left text-sm hidden md:table-cell">Phone</th>
            <th className="px-4 py-3 text-left text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3">{user.name}</td>
              <td className="px-4 py-3 hidden sm:table-cell">{user.email}</td>
              <td className="px-4 py-3 hidden md:table-cell">{user.phone}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <Link to={`/edit/${user.id}`} className="px-3 py-1 rounded text-sm border hover:bg-gray-50">Edit</Link>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="px-3 py-1 rounded text-sm bg-red-100 text-red-700 hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
