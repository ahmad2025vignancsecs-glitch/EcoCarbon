import React, { useCallback } from "react";
import { motion } from "motion/react";
import { Car, Package, Truck, Factory, Fuel, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "../utils";
import { useApi } from "../hooks/useApi";
import { fetchCaptureStats, fetchLogistics } from "../services/api";

export function VehicleCapture() {
  const fetchStatsFn = useCallback(() => fetchCaptureStats(), []);
  const fetchLogisticsFn = useCallback(() => fetchLogistics(), []);

  const { data: statsData, loading: statsLoading } = useApi(fetchStatsFn);
  const { data: logisticsData, loading: logisticsLoading } = useApi(fetchLogisticsFn);

  const loading = statsLoading || logisticsLoading;

  const steps = [
    { icon: Car, label: "CO₂ Capture", desc: "Exhaust bypass to adsorption cylinder", status: "Active" },
    { icon: Package, label: "Fill Monitoring", desc: "Sensors track 95% safety threshold", status: "Active" },
    { icon: Truck, label: "Smart Pickup", desc: "AI-optimized logistics collection", status: "Pending" },
    { icon: Factory, label: "Processing", desc: "Methanation at renewable plant", status: "Active" },
    { icon: Fuel, label: "Synthetic Fuel", desc: "Back to market for clean mobility", status: "Active" },
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 animate-pulse">
              <div className="h-4 bg-slate-700 rounded w-32 mb-4" />
              <div className="h-10 bg-slate-700 rounded w-20 mb-3" />
              <div className="h-3 bg-slate-700 rounded w-28" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 animate-pulse h-[400px]" />
          <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 animate-pulse h-[400px]" />
        </div>
      </div>
    );
  }

  const stats = statsData;
  const trucks = logisticsData?.trucks ?? [];
  const alerts = logisticsData?.alerts ?? [];

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-all" />
          <h3 className="text-slate-400 font-medium mb-1">CO₂ Captured (Monthly)</h3>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-bold">{stats?.co2Captured.value ?? "—"}</h2>
            <span className="text-xl text-slate-500">{stats?.co2Captured.unit}</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-green-400 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>On track for goal</span>
          </div>
        </div>

        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
          <h3 className="text-slate-400 font-medium mb-1">Synthetic Fuel Produced</h3>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-bold">{stats?.fuelProduced.value?.toLocaleString() ?? "—"}</h2>
            <span className="text-xl text-slate-500">{stats?.fuelProduced.unit}</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm font-medium">
            <Fuel className="w-4 h-4" />
            <span>Equivalent to 45 tons of C</span>
          </div>
        </div>

        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
          <h3 className="text-slate-400 font-medium mb-1">Active Vehicles</h3>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-bold">{stats?.activeVehicles.value?.toLocaleString() ?? "—"}</h2>
            <span className="text-xl text-slate-500">{stats?.activeVehicles.unit}</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-purple-400 text-sm font-medium">
            <Car className="w-4 h-4" />
            <span>Growing by 15% WoW</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Timeline */}
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800">
          <h3 className="text-xl font-bold mb-8">Circular Economy Workflow</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-800" />
            <div className="space-y-10 relative">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center relative z-10 shadow-lg",
                    step.status === "Active" ? "bg-green-500 text-white" : "bg-slate-800 text-slate-500 border border-slate-700"
                  )}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-lg">{step.label}</h4>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                        step.status === "Active" ? "bg-green-500/10 text-green-500" : "bg-slate-500/10 text-slate-500"
                      )}>
                        {step.status}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Logistics */}
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-800">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold">Logistics Tracker</h3>
            <button className="text-green-500 text-sm font-bold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {trucks.map((trk) => (
              <div key={trk.id} className="p-5 bg-slate-900 rounded-2xl border border-slate-800 group hover:border-slate-700 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Truck className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold">{trk.id}</h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Logistics Fleet</p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-1 rounded-lg uppercase",
                    trk.status === "In Transit" ? "bg-blue-500/10 text-blue-500" :
                      trk.status === "Pickup Requested" ? "bg-orange-500/10 text-orange-400" :
                        "bg-green-500/10 text-green-500"
                  )}>
                    {trk.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">From</span>
                    <span className="font-bold">{trk.from}</span>
                    <ArrowRight className="w-3 h-3 text-slate-700" />
                    <span className="font-bold">{trk.to}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">ETA</p>
                    <p className="font-bold text-slate-300">{trk.eta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {alerts.length > 0 && (
            <div className="mt-8 p-6 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-orange-500">{alerts[0].title}</h4>
                  <p className="text-xs text-slate-400">{alerts[0].message}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
