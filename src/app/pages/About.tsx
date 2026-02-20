import React, { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Target, Users, Leaf, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContactForm } from "../services/api";

export function About() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await submitContactForm(formData);
      setStatus("success");
      setStatusMessage(res.message);
      setFormData({ name: "", email: "", message: "" });
      // Reset success state after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setStatusMessage(err instanceof Error ? err.message : "Failed to submit. Is the backend running?");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-16 py-8">
      <section className="text-center space-y-6">
        <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold uppercase tracking-widest">
          The Vision
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight">
          Pioneering India's First <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
            Carbon-Negative Grid
          </span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          EcoCarbon Grid is an integrated mobility solution designed for SIH 2025. We combine roadside pollution purification (EcoReflect) with vehicle-based carbon capture (CarbonLoop) to create a truly circular carbon economy.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            title: "Our Mission",
            icon: Target,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
            desc: "To reduce urban air pollution by 40% and capture 100,000 tons of CO2 annually through distributed roadside and vehicle infrastructure."
          },
          {
            title: "Environmental Impact",
            icon: Leaf,
            color: "text-green-400",
            bg: "bg-green-400/10",
            desc: "By converting captured carbon into synthetic fuels, we reduce the dependency on fossil fuels and lower the net carbon footprint of transportation."
          },
          {
            title: "Smart Cities Integration",
            icon: ShieldCheck,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
            desc: "Our IoT network provides real-time data for city planners, health authorities, and citizens to create safer, cleaner urban environments."
          },
          {
            title: "Scalability",
            icon: Users,
            color: "text-orange-400",
            bg: "bg-orange-400/10",
            desc: "Designed for rapid deployment on national highways and urban hotspots, our modular architecture allows for seamless city-wide expansion."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-[#1e293b] rounded-3xl border border-slate-800 flex gap-6"
          >
            <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
              <item.icon className={`w-7 h-7 ${item.color}`} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Contact Form */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-slate-900/50 rounded-[3rem] p-12 border border-slate-800"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Ready to build the future?</h2>
            <p className="text-slate-400">
              Join us in transforming our roads from pollution sources into air-cleaning assets.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us how you'd like to collaborate with EcoCarbon..."
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm placeholder:text-slate-600 resize-none"
              />
            </div>

            {/* Status Messages */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                <p className="text-green-400 text-sm font-medium">{statusMessage}</p>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl"
              >
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-medium">{statusMessage}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl font-bold hover:shadow-lg hover:shadow-green-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </motion.section>
    </div>
  );
}
