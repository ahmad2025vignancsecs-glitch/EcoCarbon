import React from "react";
import { motion } from "motion/react";
import { ChevronRight, Settings, Server, Cpu, Cloud, Smartphone, Zap, Filter, Share2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Workflow() {
  const steps = [
    { title: "AI Sensors Detect Gas", icon: Cpu, desc: "Electrochemical & NDIR sensors detect NOx, SO2, CO, CO2, PM2.5 in real-time." },
    { title: "Catalytic Reaction Triggered", icon: Zap, desc: "Pollutants enter the catalytic reactor where they are reduced to breathable N2, O2, and CO2." },
    { title: "Data Logged to Cloud", icon: Cloud, desc: "Via LoRaWAN or NB-IoT, edge processed data is synced to our central MQTT broker." },
    { title: "Cylinder Fill Measured", icon: Settings, desc: "Vehicle onboard systems monitor the CO2 capture cylinder fill percentage and pressure." },
    { title: "Auto Pickup Requested", icon: Smartphone, desc: "Once the threshold is reached, an automated request is sent to the nearest logistics hub." },
    { title: "CO2 Sent to Renewable Plant", icon: Server, desc: "Captured carbon is transported for processing at high-efficiency synthetic fuel plants." },
    { title: "Synthetic Fuel Created", icon: Filter, desc: "CO2 is combined with Green Hydrogen via Methanation to create high-grade synthetic fuels." },
    { title: "Fuel Returns to Market", icon: Share2, desc: "Clean synthetic fuel is distributed back to the mobility sector, closing the carbon loop." },
  ];

  return (
    <div className="space-y-12 pb-12">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          The EcoCarbon <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Architecture</span>
        </h1>
        <p className="text-xl text-slate-400">
          A fully automated, end-to-end technical workflow connecting roadside purification with vehicle carbon capture.
        </p>
      </div>

      {/* Main Workflow Visualization */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            {i < steps.length - 1 && i % 4 !== 3 && (
              <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-slate-800 z-0" />
            )}
            <div className="bg-[#1e293b] p-6 rounded-3xl border border-slate-800 h-full flex flex-col items-center text-center relative z-10 hover:border-green-500/50 transition-all hover:shadow-2xl hover:shadow-green-500/10">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-green-400">
                <step.icon className="w-8 h-8" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">Step 0{i + 1}</span>
              <h3 className="text-lg font-bold mb-3">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Technical Diagrams (from the images) */}
      <div className="mt-20 space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Technical Blueprints</h2>
          <p className="text-slate-400 mt-2">Internal system architectures for EcoReflect and CarbonLoop modules.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-[#1e293b] rounded-3xl border border-slate-800 overflow-hidden p-8 flex flex-col gap-6">
             <h4 className="text-lg font-bold text-center">EcoReflect System</h4>
             <div className="bg-white rounded-2xl p-4 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <ImageWithFallback src="figma:asset/51315876ff94a8dc505d7d3dc2060f284c5b6827.png" alt="EcoReflect Flow" className="max-h-full object-contain" />
             </div>
             <p className="text-xs text-slate-500 text-center uppercase font-bold tracking-widest">Roadside Air Purification Flow</p>
          </div>

          <div className="bg-[#1e293b] rounded-3xl border border-slate-800 overflow-hidden p-8 flex flex-col gap-6">
             <h4 className="text-lg font-bold text-center">Onboard Exhaust Capture</h4>
             <div className="bg-white rounded-2xl p-4 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <ImageWithFallback src="figma:asset/88394c03819bd8290425eb787bbd2ffaaaef2476.png" alt="Exhaust Capture Flow" className="max-h-full object-contain" />
             </div>
             <p className="text-xs text-slate-500 text-center uppercase font-bold tracking-widest">Vehicle Bypass & Cylinder Monitoring</p>
          </div>

          <div className="bg-[#1e293b] rounded-3xl border border-slate-800 overflow-hidden p-8 flex flex-col gap-6">
             <h4 className="text-lg font-bold text-center">The Carbon Circularity</h4>
             <div className="bg-white rounded-2xl p-4 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <ImageWithFallback src="figma:asset/5bcb290fca8608f60226ad068cccbfa8025bc902.png" alt="CarbonLoop Flow" className="max-h-full object-contain" />
             </div>
             <p className="text-xs text-slate-500 text-center uppercase font-bold tracking-widest">End-to-End Logistics & Distribution</p>
          </div>
        </div>
      </div>

      {/* IoT Architecture Detail */}
      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-[3rem] p-12 border border-slate-800">
        <div className="max-w-3xl">
          <h3 className="text-2xl font-bold mb-6">IoT Communication Stack</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 border border-slate-800">
                  <span className="text-green-400 font-bold">01</span>
                </div>
                <div>
                  <h4 className="font-bold">MQTT Protocol</h4>
                  <p className="text-sm text-slate-400">Lightweight publish-subscribe model ideal for high-latency city environments.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 border border-slate-800">
                  <span className="text-green-400 font-bold">02</span>
                </div>
                <div>
                  <h4 className="font-bold">LoRaWAN Connectivity</h4>
                  <p className="text-sm text-slate-400">Long-range (5-15km) low-power radio modules ensuring persistent connection for roadside nodes.</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 border border-slate-800">
                  <span className="text-green-400 font-bold">03</span>
                </div>
                <div>
                  <h4 className="font-bold">Edge Processing</h4>
                  <p className="text-sm text-slate-400">Each node performs local compute to reduce bandwidth and provide instant reaction triggers.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 border border-slate-800">
                  <span className="text-green-400 font-bold">04</span>
                </div>
                <div>
                  <h4 className="font-bold">End-to-End Security</h4>
                  <p className="text-sm text-slate-400">TLS/SSL encryption for all data packets between nodes and the central cloud server.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
