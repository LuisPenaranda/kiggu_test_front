"use client";
import React from "react";

const severityColors = {
  LOW: "border-green-500",
  MED: "border-yellow-500",
  HIGH: "border-orange-500",
  CRITICAL: "border-red-500",
};

const WatchlistList = ({ watchlists }) => {
  if (!watchlists || watchlists.length === 0) return <p>No watchlists yet.</p>;

  return (
    <div className="flex flex-col gap-4">
      {watchlists.map((w) => (
        <div
          key={w.id}
          className="p-4 rounded-lg shadow-sm border-l-4 border-gray-400 bg-foreground/5"
        >
          <h3 className="font-bold text-lg">{w.name}</h3>
          <div className="flex flex-wrap gap-1 mt-2">
            {w.terms.map((t) => (
              <span
                key={t}
                className="px-2 py-1 rounded text-xs bg-gray-200 dark:bg-gray-700"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            {w.events?.length || 0} event{w.events?.length !== 1 ? "s" : ""}
          </div>

          {w.events && w.events.length > 0 && (
            <div className="mt-2 space-y-1">
              {w.events.slice(-3).map((e) => (
                <div
                  key={e.id}
                  className={`p-2 rounded border-l-4 ${
                    severityColors[e.severity] || "border-gray-400"
                  } bg-white dark:bg-gray-800`}
                >
                  <div className="flex justify-between text-sm">
                    <span>{e.term}</span>
                    <span className="text-gray-500">{new Date(e.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="text-xs">{e.summary}</p>
                  <p className="italic text-xs">{e.suggestion}</p>
                  {e.fromCache && <span className="text-blue-500 text-xs">from cache</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WatchlistList;
