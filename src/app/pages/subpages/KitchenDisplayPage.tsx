import React, { useState } from "react";
import { LIVE_ORDERS } from "@/app/data";
import { Clock } from "lucide-react";

export function KitchenDisplayPage() {
  const [orders, setOrders] = useState(LIVE_ORDERS);

  const advanceStatus = (id: string) => {
    const seq: Record<string, string> = {
      pending: "preparing",
      preparing: "ready",
      ready: "served",
    };
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: seq[o.status] || o.status } : o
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
            Kitchen Display System (KDS)
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Real-time kitchen order queue and ticket status
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <Clock size={16} className="text-amber-500" />
          Avg Prep Time: 12 mins
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {["pending", "preparing"].map((status) => (
          <div key={status} className="space-y-4">
            <h3 className="font-bold text-gray-700 uppercase tracking-wider text-xs flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${status === "pending" ? "bg-amber-500" : "bg-blue-500"}`} />
              {status} ({orders.filter((o) => o.status === status).length})
            </h3>
            {orders
              .filter((o) => o.status === status)
              .map((o) => (
                <div
                  key={o.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-3"
                >
                  <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                    <div>
                      <div className="font-bold text-gray-900 text-base">{o.id}</div>
                      <div className="text-xs text-gray-400">
                        Table {o.tableNo} · {o.time}
                      </div>
                    </div>
                    <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold">
                      15m
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {o.items.map((i, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="font-semibold text-gray-800">
                          {i.quantity}x {i.name}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => advanceStatus(o.id)}
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                  >
                    {status === "pending" ? "Start Preparing" : "Mark Ready"}
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
