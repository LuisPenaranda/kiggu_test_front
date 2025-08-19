"use client";
import { useState } from "react";

const EventForm = ({ watchlists, onAddEvent }) => {
  const [term, setTerm] = useState("");
  const [watchlistId, setWatchlistId] = useState("");
  const [loading, setLoading] = useState(false); // optional: show AI processing
  const [error, setError] = useState(""); // inline error handling

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!term || !watchlistId) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4000/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, watchlistId }),
      });

      if (!res.ok) {
        setError("Failed to create event.");
        setLoading(false);
        return;
      }

      const data = await res.json();

      // Include "fromCache" if backend indicates this
      onAddEvent(data);
      setTerm("");
      setWatchlistId("");
    } catch (err) {
      console.error("Error adding event:", err);
      setError("Unexpected error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <select
        className="mr-2 border p-2 rounded bg-gray-100 text-gray-900 dark:text-gray-100"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
        value={watchlistId}
        onChange={(e) => setWatchlistId(e.target.value)}
        required
      >
        <option value="">Select Watchlist</option>
        {watchlists.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>

      <input
        className="border p-2 rounded focus:outline-none focus:ring-0"
        type="text"
        placeholder="Event term"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        required
      />

      {error && <span className="text-red-600 text-sm">{error}</span>}

      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : "Add Event"}
      </button>
    </form>
  );
};

export default EventForm;
