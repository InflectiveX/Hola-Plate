import React from "react";
import { salesData, categoryRevenue } from "@/app/data";
import { TrendingUp, DollarSign, Users, ShoppingBag } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2
          className="text-2xl font-bold text-gray-900"
          style={{ fontFamily: "Outfit,sans-serif" }}
        >
          Analytics & Revenue Intelligence
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Detailed breakdown of sales performance, orders, and customer insights
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Today Revenue", value: "$9,240", icon: DollarSign, c: "bg-emerald-50 text-emerald-600" },
          { label: "Orders Today", value: "138", icon: ShoppingBag, c: "bg-blue-50 text-blue-600" },
          { label: "Avg Ticket Size", value: "$67", icon: TrendingUp, c: "bg-amber-50 text-amber-600" },
          { label: "Active Customers", value: "412", icon: Users, c: "bg-purple-50 text-purple-600" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${kpi.c}`}>
              <kpi.icon size={18} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
            <div className="text-xs text-gray-400 mt-1">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 text-base">Weekly Revenue Trend</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="day" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#F59E0B" fill="#FEF3C7" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
