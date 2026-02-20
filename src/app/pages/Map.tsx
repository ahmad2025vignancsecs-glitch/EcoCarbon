import React, { useState, useCallback, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Filter, Layers, Navigation2, Wind } from "lucide-react";
import { cn } from "../utils";
import { useApi } from "../hooks/useApi";
import { fetchHotspots, fetchMapNodes } from "../services/api";
import type { Hotspot } from "../services/api";

export function Map() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMetric, setActiveMetric] = useState<"AQI" | "NOx" | "Traffic">("AQI");
  const [filteredHotspots, setFilteredHotspots] = useState<Hotspot[]>([]);

  const fetchHotspotsFn = useCallback(() => fetchHotspots(), []);
  const fetchNodesFn = useCallback(() => fetchMapNodes(), []);

  const { data: hotspotData, loading: hotspotsLoading } = useApi(fetchHotspotsFn);
  const { data: nodeData, loading: nodesLoading } = useApi(fetchNodesFn);

  const hotspots = hotspotData?.hotspots ?? [];
  const nodes = nodeData?.nodes ?? [];

  // Client-side search filter
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredHotspots(hotspots);
    } else {
      const q = searchQuery.toLowerCase();
      setFilteredHotspots(
        hotspots.filter(
          (h) =>
            h.label.toLowerCase().includes(q) ||
            String(h.aqi).includes(q)
        )
      );
    }
  }, [searchQuery, hotspots]);

  const loading = hotspotsLoading || nodesLoading;

  // Metric-dependent display behavior
  const getMetricValue = (spot: Hotspot) => {
    switch (activeMetric) {
      case "NOx": return Math.round(spot.aqi * 0.3);
      case "Traffic": return Math.round(spot.aqi * 1.2);
      default: return spot.aqi;
    }
  };

  const getMetricLabel = () => {
    switch (activeMetric) {
      case "NOx": return "NOx (ppm)";
      case "Traffic": return "Traffic Idx";
      default: return "AQI";
    }
  };

  if (loading) {
    return (
      <div className="h-[calc(100vh-200px)] flex flex-col gap-6">
        <div className="bg-[#1e293b] p-4 rounded-2xl border border-slate-800 animate-pulse h-16" />
        <div className="flex-1 flex gap-6 min-h-0">
          <div className="flex-1 bg-[#020617] rounded-3xl border border-slate-800 animate-pulse" />
          <div className="w-80 bg-[#1e293b] rounded-3xl border border-slate-800 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col gap-6">
      {/* Search & Filters */}
      <div className="flex flex-wrap gap-4 items-center justify-between bg-[#1e293b] p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-4 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hotspots, nodes, or locations..."
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          {(["AQI", "NOx", "Traffic"] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setActiveMetric(metric)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                activeMetric === metric
                  ? "bg-slate-800 shadow-sm text-white"
                  : "text-slate-500 hover:text-white"
              )}
            >
              {metric}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Main Map Visualization */}
        <div className="flex-1 relative bg-[#020617] rounded-3xl border border-slate-800 overflow-hidden shadow-inner">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1730317195705-8a265a59ed1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="City Map"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlay Grid */}
          <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none opacity-20">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-slate-500" />
            ))}
          </div>

          {/* Hotspots */}
          {filteredHotspots.map((spot, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="absolute rounded-full flex items-center justify-center cursor-pointer group"
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                width: spot.size,
                height: spot.size,
                backgroundColor: spot.color,
                boxShadow: `0 0 40px ${spot.color}`,
              }}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-lg animate-ping" />
              <div className="w-2 h-2 rounded-full bg-white relative z-10" />

              {/* Tooltip on hover */}
              <div className="absolute bottom-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl z-20 pointer-events-none w-40">
                <p className="text-xs font-bold text-slate-400 uppercase">{spot.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl font-bold">{getMetricValue(spot)}</span>
                  <span className="text-[10px] text-slate-500 font-bold">{getMetricLabel()}</span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Map Controls */}
          <div className="absolute right-6 top-6 flex flex-col gap-3">
            {[Layers, Navigation2, Wind].map((Icon, i) => (
              <button key={i} className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl hover:bg-slate-800 transition-all shadow-xl">
                <Icon className="w-5 h-5 text-slate-300" />
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute left-6 bottom-6 bg-slate-900/80 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-xl">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Air Quality Index</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Good", range: "0 - 50", color: "bg-green-500" },
                { label: "Moderate", range: "51 - 100", color: "bg-yellow-500" },
                { label: "Unhealthy", range: "101 - 200", color: "bg-orange-500" },
                { label: "Very Unhealthy", range: "201 - 300", color: "bg-red-500" },
                { label: "Hazardous", range: "301+", color: "bg-purple-900" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={cn("w-3 h-3 rounded-sm", item.color)} />
                  <div className="flex-1">
                    <div className="flex justify-between items-center gap-8">
                      <span className="text-[10px] font-bold text-slate-300">{item.label}</span>
                      <span className="text-[10px] font-mono text-slate-500">{item.range}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Panel */}
        <div className="w-80 flex flex-col gap-6 overflow-y-auto pr-2">
          <div className="bg-[#1e293b] p-6 rounded-3xl border border-slate-800">
            <h3 className="text-lg font-bold mb-4">Location Analysis</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Current Focus</p>
                <p className="font-bold">{filteredHotspots[0]?.label ?? "No location selected"}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-400">{filteredHotspots[0]?.aqi ?? "—"}</span>
                  <span className="px-2 py-1 bg-orange-400/10 text-orange-400 text-[10px] font-bold rounded uppercase">
                    {filteredHotspots[0] ? (filteredHotspots[0].aqi > 200 ? "Unhealthy" : filteredHotspots[0].aqi > 100 ? "Moderate" : "Good") : "N/A"}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Traffic flow has increased by 15% in the last 2 hours. EcoReflect nodes ER_1023 and ER_1024 are operating at 95% purification efficiency.
              </p>
            </div>
          </div>

          <div className="bg-[#1e293b] p-6 rounded-3xl border border-slate-800 flex-1">
            <h3 className="text-lg font-bold mb-4">Nearby Nodes</h3>
            <div className="space-y-4">
              {nodes.map((node) => (
                <div key={node.id} className="flex items-center justify-between p-3 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-700 group-hover:border-green-500 transition-colors">
                      <Navigation2 className="w-4 h-4 text-green-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">{node.id}</p>
                      <p className="text-[10px] text-slate-500">{node.dist} away</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{node.aqi}</p>
                    <p className="text-[10px] text-slate-400">AQI</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
