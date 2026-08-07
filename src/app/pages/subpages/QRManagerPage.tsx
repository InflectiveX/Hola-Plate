import React, { useState } from "react";
import { Download, Printer, RefreshCw } from "lucide-react";
import { AI_BUILDER_ITEMS } from "@/app/data";
import { MockQRCode } from "@/app/components/shared/MockQRCode";
import { useAppContext } from "@/app/context/AppContext";

export function QRManagerPage() {
  const { activeRestaurant } = useAppContext();
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const items = activeRestaurant
    ? AI_BUILDER_ITEMS.filter((i) => i.restaurantId === activeRestaurant.id)
    : AI_BUILDER_ITEMS;

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-4 py-2.5 rounded-xl shadow-xl z-50 text-sm font-medium animate-bounce">
          {toast}
        </div>
      )}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            QR Code Manager
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage and distribute QR codes for menu items
          </p>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <MockQRCode
              text={item.publicUrl || item.name || "holoplate"}
              size={100}
            />
            <div className="text-center">
              <div className="font-semibold text-gray-900 text-sm">
                {item.name}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">
                {activeRestaurant?.name || "Global Menu"}
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
                {item.qrScans} scans
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  item.status === "published"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {item.status}
              </span>
            </div>
            <div className="flex gap-2 pt-2 border-t border-gray-50 w-full justify-center">
              <button
                onClick={() => notify("QR downloaded")}
                className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                title="Download QR"
              >
                <Download size={14} />
              </button>
              <button
                onClick={() => notify("Sent to printer")}
                className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                title="Print QR"
              >
                <Printer size={14} />
              </button>
              <button
                onClick={() => notify("QR regenerated")}
                className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                title="Regenerate QR"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
