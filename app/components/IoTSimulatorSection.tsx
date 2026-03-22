// "use client";

// import { Car, Lightbulb, Zap, Shield } from "lucide-react";

// export default function IoTSimulatorSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* BADGE */}

//         <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
//           <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//           INNOVATION LABS AND SIMULATION PRODUCT
//         </div>

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//           IoT Smart City Simulator
//         </h2>

//         {/* SUBTITLE */}

//         <p className="text-gray-600 mb-12 max-w-2xl">
//           A powerful interactive platform for scenario-based smart city learning,
//           experimentation, and cybersecurity testing.
//         </p>

//         {/* TOP GRID */}

//         <div className="grid lg:grid-cols-2 gap-8 mb-10">

//           {/* LEFT IMAGE CARD */}

//           <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0b2a5b] to-[#0f3c7a] p-6 text-white">

//             <div className="text-center mb-6">

//               <p className="text-sm opacity-80">
//                 Innovation Labs & Simulation Product
//               </p>

//               <h3 className="text-xl font-semibold">
//                 IoT Smart City Simulator
//               </h3>

//               <p className="text-xs opacity-80 mt-2">
//                 Our IoT Smart City Simulator is a powerful interactive platform
//                 designed to replicate hands-on learning and experimentation in
//                 IoT architecture, device communication, and cybersecurity.
//               </p>

//             </div>

//             {/* IMAGE */}

//             <img
//               src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
//               className="rounded-xl"
//             />

//           </div>

//           {/* RIGHT TEXT CARD */}

//           <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col justify-between">

//             <p className="text-gray-600 leading-relaxed mb-6">
//               Our IoT Smart City Simulator replicates real-world smart city
//               environments and enables practical experimentation in IoT
//               architecture, device communication, and cyber defense. It supports
//               traffic systems, smart lighting, energy grids, and intrusion
//               response workflows to bridge conceptual learning with
//               deployment-ready outcomes.
//             </p>

//             <button className="bg-[#244a86] text-white px-6 py-3 rounded-full w-fit">
//               Request Demo
//             </button>

//           </div>

//         </div>

//         {/* FEATURE CARDS */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {/* CARD 1 */}

//           <div className="bg-white rounded-2xl border border-gray-200 p-6">

//             <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
//               <Car size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Traffic Systems
//             </h3>

//             <p className="text-gray-600 text-sm">
//               Simulate traffic flows and congestion control using virtual
//               traffic signal networks to improve mobility and safety.
//             </p>

//           </div>

//           {/* CARD 2 */}

//           <div className="bg-white rounded-2xl border border-gray-200 p-6">

//             <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
//               <Lightbulb size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Smart Lighting
//             </h3>

//             <p className="text-gray-600 text-sm">
//               Automate lighting control with motion and environmental sensors
//               for urban energy efficiency.
//             </p>

//           </div>

//           {/* CARD 3 */}

//           <div className="bg-white rounded-2xl border border-gray-200 p-6">

//             <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
//               <Zap size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Energy Grids
//             </h3>

//             <p className="text-gray-600 text-sm">
//               Manage distributed energy resources with real-time monitoring and
//               intelligent optimization.
//             </p>

//           </div>

//           {/* CARD 4 */}

//           <div className="bg-white rounded-2xl border border-gray-200 p-6">

//             <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
//               <Shield size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Intrusion Detection
//             </h3>

//             <p className="text-gray-600 text-sm">
//               Test smart-city cyber defenses with breach simulations, IDS
//               behavior, and response playbooks.
//             </p>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }











"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Lightbulb, Zap, Shield, ArrowRight, Scan, Activity } from "lucide-react";

const layers = [
  {
    id: "traffic",
    icon: <Car size={20} />,
    title: "Traffic Infrastructure",
    desc: "Virtual signal networks and congestion control algorithms.",
    detail: "Replicates real-world V2X (Vehicle-to-Everything) communication protocols.",
    color: "bg-blue-500",
    shadow: "shadow-blue-500/20"
  },
  {
    id: "lighting",
    icon: <Lightbulb size={20} />,
    title: "Grid & Lighting",
    desc: "Motion-synced urban lighting and distributed energy management.",
    detail: "Simulates sensor-driven luminosity adjustments and load balancing.",
    color: "bg-amber-400",
    shadow: "shadow-amber-400/20"
  },
  {
    id: "energy",
    icon: <Zap size={20} />,
    title: "Energy Grid",
    desc: "Distributed resource management and load optimization.",
    detail: "Real-time monitoring and intelligent balancing of renewable nodes.",
    color: "bg-emerald-500",
    shadow: "shadow-emerald-500/20"
  },
  {
    id: "cyber",
    icon: <Shield size={20} />,
    title: "Cyber Defense Layer",
    desc: "Intrusion detection and breach response playbooks.",
    detail: "Integrates with professional SOC tooling for live threat hunting.",
    color: "bg-red-500",
    shadow: "shadow-red-500/20"
  }
];

export default function BlueprintSimulator() {
  const [hoveredId, setHoveredId] = useState<string | null>(layers[0].id);

  return (
    <section className="w-full py-32 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT: CONTENT ENGINE */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a3d6d]/5 border border-[#1a3d6d]/10 px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] text-[#1a3d6d] mb-8 uppercase">
            <Scan size={12} /> Simulation Architecture
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-bold text-[#1a3d6d] tracking-tighter leading-[0.9] mb-8">
            Smart City <br />
            <span className="font-serif italic font-light text-blue-500 text-[1.1em]">OS Simulator</span>
          </h2>
          
          <p className="text-zinc-500 text-xl font-light leading-relaxed max-w-lg mb-12">
            A high-fidelity sandbox for IoT experimentation, bridging conceptual learning 
            with deployment-ready security outcomes.
          </p>

          <div className="space-y-4 mb-12">
            {layers.map((layer) => (
              <div 
                key={layer.id}
                onMouseEnter={() => setHoveredId(layer.id)}
                className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border
                  ${hoveredId === layer.id ? 'bg-zinc-50 border-zinc-200' : 'bg-transparent border-transparent opacity-60'}
                `}
              >
                <div className="flex items-start gap-4">
                   <div className={`p-3 rounded-xl transition-colors ${hoveredId === layer.id ? 'bg-[#1a3d6d] text-white' : 'bg-zinc-100 text-zinc-400'}`}>
                      {layer.icon}
                   </div>
                   <div>
                      <h3 className="font-bold text-[#1a3d6d] mb-1">{layer.title}</h3>
                      <p className="text-sm text-zinc-500 leading-relaxed">{layer.desc}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>

          <button className="group flex items-center gap-4 bg-[#1a3d6d] text-white px-10 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-900/10">
            Initialize Demo <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        {/* RIGHT: THE 3D STACK VISUAL */}
        <div className="relative h-[700px] perspective-[2000px] hidden lg:flex items-center justify-center">
          {/* Adjusted the container rotation for better visibility */}
          <div className="relative w-full max-w-md transform-gpu rotate-x-[45deg] rotate-z-[-20deg]">
            
            {layers.map((layer, index) => {
              const isActive = hoveredId === layer.id;
              
              return (
                <motion.div
                  key={layer.id}
                  animate={{
                    // Lift the active card higher and push unhovered cards lower
                    z: isActive ? 120 : 0,
                    // Increased spacing (index * -80) so you can see the content of lower cards
                    y: index * -80,
                    opacity: isActive ? 1 : 0.4,
                    scale: isActive ? 1.02 : 1,
                    zIndex: isActive ? 50 : index // Keeps the hovered card visually on top
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className={`absolute inset-0 h-72 w-full rounded-[2.5rem] bg-white border border-zinc-200 p-8 flex flex-col justify-between shadow-2xl
                    ${isActive ? 'ring-2 ring-blue-500/20' : ''}
                  `}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${layer.color} ${layer.shadow}`}>
                      {layer.icon}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-zinc-400">
                      <Activity size={12} className={isActive ? "text-green-500 animate-pulse" : "text-zinc-300"} />
                      {isActive ? "SYSTEM_ACTIVE" : "STANDBY"}
                    </div>
                  </div>

                  <div>
                     <p className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2">Protocol Layer_0{index + 1}</p>
                     <h4 className="text-2xl font-bold text-[#1a3d6d] mb-4 leading-tight">{layer.title}</h4>
                     
                     <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.p 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-xs text-zinc-500 font-medium leading-relaxed max-w-[280px]"
                          >
                            {layer.detail}
                          </motion.p>
                        )}
                     </AnimatePresence>
                  </div>
                </motion.div>
              );
            }).reverse()}

          </div>

          {/* Ambient Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
        .perspective-2000 { perspective: 2000px; }
      `}</style>
    </section>
  );
}














