"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { COE_EVENTS, type CoEEvent } from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";
import { EventModal } from "@/components/EventModal";
import { EventCountdown } from "@/components/EventCountdown";

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<CoEEvent | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
          Ecosystem &amp; Workshops
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">
          Events &amp; <span className="text-orange-kinetic">Proposal Calls</span>
        </h1>
        <p className="text-sm text-orange-950/70">
          Click any event card to view full details, venue, and registration options.
        </p>
      </div>

      {COE_EVENTS[0] && (
        <EventCountdown
          date={COE_EVENTS[0].date}
          variant="featured"
          label={`Next Flagship Event: ${COE_EVENTS[0].title}`}
        />
      )}

      <div className="space-y-6">
        {COE_EVENTS.map((ev, idx) => (
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            onClick={() => setSelectedEvent(ev)}
            className="cursor-pointer"
          >
            <InteractiveCard className="overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-4 h-48 md:h-auto overflow-hidden bg-black">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="md:col-span-8 p-6 space-y-2 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#EA580C]">
                    <span>{ev.date} • {ev.category}</span>
                    <EventCountdown date={ev.date} variant="compact" />
                  </div>
                  <h2 className="text-xl font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
                    {ev.title}
                  </h2>
                  <div className="text-xs font-medium text-slate-500">{ev.location}</div>
                  <p className="text-sm text-slate-600 pt-1 leading-relaxed">{ev.summary}</p>
                  <div className="pt-1 text-xs font-semibold text-[#EA580C]">
                    View Event Details →
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>

      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
