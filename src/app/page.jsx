"use client";
import React from "react";
import Image from "next/image";

import WatchlistForm from "../components/WatchlistForm";
import EventForm from "../components/EventForm";
import WatchlistList from "../components/WatchlistList";
import EventList from "../components/EventList";

import { useState, useEffect } from "react";   

export default function Home() {

  const [watchlists, setWatchlists] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/watchlists")
      .then((res) => res.json())
      .then(setWatchlists);
  }, []);

  const handleAddWatchlist = (w) => setWatchlists([...watchlists, w]);
  const handleAddEvent = (newEvent) => { setEvents((prev) => {
     // Remove any previous event with the same id 
     const filtered = prev.filter((ev) => ev.id !== newEvent.id); 
     return [newEvent, ...filtered]; 
    });
   };

  return (
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[22px] row-start-2 items-center sm:items-start">
        {/** both elements of the list */}
        <div className="mb-8">
          <h1>
            <b>KIGGU TEST FRONT</b>
          </h1>
        </div>
        
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-8 tracking-[-.01em]">
            Create a Watchlist
            <WatchlistForm onAdd={handleAddWatchlist} />
          </li>
          <li className="mb-8 tracking-[-.01em]">
            Create an event
            <EventForm watchlists={watchlists} onAddEvent={handleAddEvent} />
          </li>
          <li className="mb-8 tracking-[-.01em]">
            Get all Watchlists
            <WatchlistList watchlists={watchlists} />
          </li>
          <li className="mb-8 tracking-[-.01em]">
            Visualize events that are in cache
            <EventList events={events} />
          </li>
        </ol>

      </main>
    </div>
  );
}
