import React, { useState } from "react";

/**
 * UserForm props:
 * - initialValues: { name, email, phone } (optional)
 * - onSubmit: async function(values)
 * - submitText: string
 */
export default function UserForm({
  initialValues = {},
  onSubmit,
  submitText = "Save",
}) {
  const [form, setForm] = useState({
    name: initialValues.name || "",
    email: initialValues.email || "",
    phone: initialValues.phone || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    // Basic client-side validation
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err?.message || "An error occurred.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className=" flex justify-center items-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow max-w-lg w-full flex flex-col justify-center items-center"
      >
        {error && (
          <div className="mb-4 text-sm text-red-700 bg-red-50 p-2 rounded w-full text-center">
            {error}
          </div>
        )}

        <div className="mb-4 w-full">
          <label className="block text-sm mb-1">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Full name"
          />
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm mb-1">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="email@example.com"
          />
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm mb-1">Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="+1 555-555-5555"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-[#B2431F] text-white rounded hover:bg-[#9f3b1a] transition"
          >
            {submitting ? "Saving..." : submitText}
          </button>
        </div>
      </form>
    </div>
  );
}
