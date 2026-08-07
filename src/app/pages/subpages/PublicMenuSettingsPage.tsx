import React, { useState } from "react";
import { Globe, ExternalLink, Copy, Check } from "lucide-react";
import { useAppContext } from "@/app/context/AppContext";

export function PublicMenuSettingsPage() {
  const { activeRestaurant } = useAppContext();
  const [copied, setCopied] = useState(false);
  const slug = activeRestaurant?.slug || "osteria-centrale";
  const publicUrl = `https://menu.holoplate.com/${slug}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-lg font-bold text-gray-900"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            Public Menu Settings
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Control how your public digital menu appears to guests
          </p>
        </div>
        <button
          onClick={() => window.open(`/menu/${slug}`, "_blank")}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
        >
          <ExternalLink size={15} /> View Public Menu
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 text-sm">
          Your Public Digital Menu Link
        </h3>
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-200 px-4 py-3">
          <Globe size={16} className="text-amber-500 flex-shrink-0" />
          <span className="text-sm text-blue-600 font-medium flex-1 truncate">
            {publicUrl}
          </span>
          <button
            onClick={copyToClipboard}
            className="text-xs text-gray-600 hover:text-gray-900 font-semibold transition-colors flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-2xs"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-600" /> Copied!
              </>
            ) : (
              <>
                <Copy size={13} /> Copy Link
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
