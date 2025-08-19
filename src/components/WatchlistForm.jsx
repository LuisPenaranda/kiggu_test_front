"use client";
import { useState } from "react";

const WatchlistForm = ({ onAdd, existingWatchlists = [] }) => {
  const [name, setName] = useState("");
  const [termsInput, setTermsInput] = useState("");
  const [terms, setTerms] = useState([]);
  const [error, setError] = useState("");

  const handleAddTerm = (e) => {
    e.preventDefault();
    const trimmed = termsInput.trim();
    if (trimmed && !terms.includes(trimmed)) {
      setTerms([...terms, trimmed]);
      setTermsInput("");
    }
  };

  const handleRemoveTerm = (termToRemove) => {
    setTerms(terms.filter((t) => t !== termToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      setError("Watchlist name is required.");
      return;
    }

    if (existingWatchlists.some((w) => w.name.toLowerCase() === name.toLowerCase())) {
      setError("Watchlist name already exists.");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/watchlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, terms }),
      });

      if (res.status === 409) {
        setError("Watchlist name already exists.");
        return;
      }

      const data = await res.json();
      onAdd(data);
      setName("");
      setTerms([]);
      setTermsInput("");
      setError("");
    } catch (err) {
      console.error("Error adding watchlist:", err);
      setError("Unexpected error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="text"
        placeholder="Watchlist name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="border p-2 rounded focus:outline-none focus:ring-0"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      />

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add term"
          value={termsInput}
          onChange={(e) => setTermsInput(e.target.value)}
          required
          className="flex-1 border p-2 rounded focus:outline-none focus:ring-0"
          style={{
            backgroundColor: "var(--background)",
            color: "var(--foreground)",
          }}
        />
        <button
          onClick={handleAddTerm}
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mt-1">
        {terms.map((t) => (
          <span
            key={t}
            className="px-2 py-1 rounded border border-gray-400 flex items-center gap-1"
            style={{
              backgroundColor: "var(--background)",
              color: "var(--foreground)",
            }}
          >
            {t}
            <button
              type="button"
              onClick={() => handleRemoveTerm(t)}
              className="text-xs font-bold"
              style={{ color: "var(--foreground)" }}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <button
        type="submit"
      >
        Create Watchlist
      </button>

      {error && <span className="text-red-600 text-sm mt-1">{error}</span>}
    </form>
  );
};

export default WatchlistForm;
