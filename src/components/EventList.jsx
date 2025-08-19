"use client";
import React from "react";

const severityColors = {
  LOW: "border-green-500",
  MED: "border-yellow-500",
  HIGH: "border-orange-500",
  CRITICAL: "border-red-500",
};

const EventList = ({ events }) => {
  if (!events || events.length === 0) return <p>No events yet.</p>;

  return (
    <div className="flex flex-col gap-3">
      {events.map((e) => (
        <div
          key={e.id}
          className={`p-4 rounded-lg border-l-4 ${
            severityColors[e.severity] || "border-gray-400"
          } bg-white dark:bg-gray-800 shadow-sm`}
        >
          <div className="flex justify-between mb-1">
            <span className="font-bold">{e.term}</span>
            <span className="text-xs text-gray-500">{new Date(e.createdAt).toLocaleString()}</span>
          </div>
          <p className="text-sm">{e.summary}</p>
          <p className="mt-1 text-xs italic">{e.suggestion}</p>
          {e.fromCache && <span className="text-blue-500 text-xs">from cache</span>}
        </div>
      ))}
    </div>
  );
};

export default EventList;
