import React, { useCallback } from "react";
import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Wind, Activity, Zap, Car } from "lucide-react";
import { cn } from "../utils";
import { useApi } from "../hooks/useApi";
import { fetchDashboard } from "../services/api";
import type { GasStat } from "../services/api";

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Zap,
  Wind,
};

export function Dashboard() {
  const fetchFn = useCallback(() => fetchDashboard(), []);
  const { data, loading, error } = useApi(fetchFn);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-[#1e293b] p-6 rounded-3xl border border-slate-800 animate-pulse">
              <div className="h-4 bg-slate-700 rounded w-24 mb-4" />
              <div className="h-8 bg-slate-700 rounded w-16 mb-2" />
              <div className="h-3 bg-slate-700 rounded w-32" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#1e293b] p-8 rounded-3xl border border-slate-800 animate-pulse h-[400px]" />
          <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 animate-pulse h-[400px]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center max-w-md">
          <p className="text-red-400 font-bold text-lg mb-2">Failed to load dashboard</p>
          <p className="text-slate-400 text-sm">{error}</p>
          <p className="text-slate-500 text-xs mt-4">Make sure the backend server is running on port 3001</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { currentAqi, gasStats, chartData, captureHubs } = data;

  return (
    <div className="space-y-8">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-1 md:col-span-2 lg:col-span-1 bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-3xl shadow-xl shadow-red-900/20"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-white/80 font-medium">Real-time AQI</h3>
            <span className="px-2 py-1 bg-white/20 rounded-lg text-xs font-bold uppercase tracking-wider">{currentAqi.status}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-5xl font-bold text-white">{currentAqi.value}</h2>
            <span className="text-white/60">Points</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-white/80 text-sm">
            <ArrowUpRight className="w-4 h-4" />
            <span>{currentAqi.changeText}</span>
          </div>
        </motion.div>

        {gasStats.map((stat: GasStat, index: number) => {
          const IconComponent = iconMap[stat.icon] || Activity;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1e293b] p-6 rounded-3xl border border-slate-800"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-2xl bg-slate-800" style={{ color: stat.color }}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  stat.change.startsWith("+") ? "text-red-400" : "text-green-400"
                )}>
                  {stat.change.startsWith("+") ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.label}</h3>
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl font-bold text-white">{stat.value}</h2>
                <span className="text-slate-500 text-sm">{stat.unit}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-[#1e293b] p-8 rounded-3xl border border-slate-800"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold">Pollution Trends</h3>
            <div className="flex gap-4 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-slate-400 text-xs">AQI Index</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-slate-400 text-xs">NOx Levels</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", borderRadius: "12px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area type="monotone" dataKey="aqi" stroke="#22c55e" fillOpacity={1} fill="url(#colorAqi)" />
                <Line type="monotone" dataKey="nox" stroke="#3b82f6" strokeWidth={3} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800"
        >
          <h3 className="text-xl font-bold mb-8">Carbon Capture Hubs</h3>
          <div className="space-y-6">
            {captureHubs.map((node) => (
              <div key={node.name} className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">{node.name}</h4>
                    <p className="text-xs text-slate-500">{node.city}</p>
                  </div>
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded-lg",
                    node.status === "Active" ? "bg-green-500/10 text-green-500" :
                      node.status === "Warning" ? "bg-red-500/10 text-red-500" :
                        "bg-slate-500/10 text-slate-500"
                  )}>
                    {node.status}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${node.fill}%` }}
                    className={cn(
                      "h-full rounded-full",
                      node.fill > 90 ? "bg-red-500" : node.fill > 70 ? "bg-orange-500" : "bg-green-500"
                    )}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <span>Cylinder Fill</span>
                  <span>{node.fill}%</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-blue-500 font-bold hover:shadow-lg hover:shadow-green-500/20 transition-all flex items-center justify-center gap-2">
            <Car className="w-5 h-5" />
            Manage Logistics
          </button>
        </motion.div>
      </div>
    </div>
  );
}
