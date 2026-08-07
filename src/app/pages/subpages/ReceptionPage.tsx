import React, { useState } from "react";
import { TABLES, LIVE_ORDERS } from "@/app/data";
import { Bell, Users, CheckCircle, Clock } from "lucide-react";

export function ReceptionPage() {
  const [tables, setTables] = useState(TABLES);
  const [orders] = useState(LIVE_ORDERS);

  const toggleTableStatus = (id: number) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status:
                t.status === "available"
                  ? "occupied"
                  : t.status === "occupied"
                  ? "reserved"
                  : "available",
            }
          : t
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl font-bold text-gray-900"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            Reception & Table Management
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Real-time table allocation, seating, and live customer orders
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {tables.map((t) => (
          <div
            key={t.id}
            onClick={() => toggleTableStatus(t.id)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between h-32 ${
              t.status === "available"
                ? "bg-emerald-50/60 border-emerald-200 text-emerald-900"
                : t.status === "occupied"
                ? "bg-amber-50/60 border-amber-200 text-amber-900"
                : "bg-purple-50/60 border-purple-200 text-purple-900"
            }`}
          >
            <div className="flex justify-between items-start">
              <span className="font-bold text-base">Table {t.number}</span>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/80 shadow-2xs">
                {t.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <Users size={13} /> {t.capacity} seats
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 text-base">Active Floor Orders</h3>
        <div className="divide-y divide-gray-100">
          {orders.map((o) => (
            <div key={o.id} className="py-3 flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm text-gray-900">
                  {o.id} · Table {o.tableNo}
                </div>
                <div className="text-xs text-gray-400">
                  {o.customer || "Guest"} · {o.items.length} items
                </div>
              </div>
              <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold capitalize">
                {o.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
