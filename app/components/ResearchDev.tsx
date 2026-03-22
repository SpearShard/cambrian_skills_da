// "use client";

// const researchCards = [
//   {
//     category: "AI & ML",
//     title: "Artificial Intelligence & Machine Learning",
//     desc: "Custom AI for analytics, anomaly detection, and automation. Focus on explainable, edge, and federated AI for secure, privacy-centric systems.",
//     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//     areas: [
//       "Computer Vision",
//       "Natural Language Processing",
//       "Predictive Analytics"
//     ]
//   },
//   {
//     category: "CYBERSECURITY",
//     title: "Cybersecurity & Threat Intelligence",
//     desc: "AI-powered threat detection, APT research, Red/Blue Team strategies, and zero-day defense.",
//     image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
//     areas: [
//       "Network Security",
//       "Cloud Security",
//       "Threat Intelligence"
//     ]
//   },
//   {
//     category: "IOT SECURITY",
//     title: "IoT & OT Security",
//     desc: "Security for industrial IoT using threat modeling and simulation. AI-driven monitoring for SCADA, PLCs, and critical OT systems.",
//     image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
//     areas: [
//       "Industrial IoT",
//       "Edge Computing",
//       "Device Security"
//     ]
//   },
//   {
//     category: "SPACE TECH",
//     title: "Space Technology",
//     desc: "R&D in CubeSat, CanSat, telemetry, and space communications. Focus on GNSS accuracy, satellite analytics, and space cyber resilience.",
//     image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
//     areas: [
//       "Satellite Communications",
//       "Space Cybersecurity",
//       "Telemetry Systems"
//     ]
//   },
//   {
//     category: "AUTOMOTIVE SECURITY",
//     title: "Automotive Security",
//     desc: "Research on secure V2X communication, ECU firmware integrity, and OTA update protection.",
//     image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
//     areas: [
//       "Connected Vehicles",
//       "Autonomous Systems",
//       "V2X Security"
//     ]
//   },
//   {
//     category: "BLOCKCHAIN",
//     title: "Blockchain Technology",
//     desc: "Secure smart contracts and decentralized systems. Focus on scalability, data integrity, and enterprise trust frameworks.",
//     image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0",
//     areas: [
//       "Smart Contracts",
//       "Decentralized Identity",
//       "Enterprise Blockchain"
//     ]
//   },
//   {
//     category: "DIGITAL TWIN",
//     title: "Digital Twin Technology",
//     desc: "Virtual replicas of physical systems for simulation, monitoring, and predictive maintenance.",
//     image: "https://images.unsplash.com/photo-1677442135722-5f2a0db2e8cc",
//     areas: [
//       "Industrial Simulation",
//       "Predictive Maintenance",
//       "System Optimization"
//     ]
//   },
//   {
//     category: "DIGITAL FORENSICS",
//     title: "Digital Forensics",
//     desc: "Evidence analysis, cloud/mobile forensics, blockchain tracing, and anti-forensic R&D.",
//     image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
//     areas: []
//   }
// ];

// export default function ResearchDevelopmentSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-7xl mx-auto">

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
//           Research and Development
//         </h2>

//         {/* DESCRIPTION */}

//         <p className="max-w-3xl text-gray-600 leading-relaxed mb-14">
//           At Cambrian SkillsDA, Research & Development is the cornerstone of our
//           innovation strategy—powering advanced technology solutions through
//           scientific inquiry, deep-tech exploration, and product-oriented
//           development. Our R&D is focused on creating secure, intelligent, and
//           scalable solutions that address the challenges of an increasingly
//           digital and connected world. We combine rigorous research practices
//           with hands-on experimentation to deliver technologies that are
//           industry-relevant, future-ready, and globally applicable.
//         </p>

//         {/* GRID */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {researchCards.map((card, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
//             >

//               {/* IMAGE */}

//               <img
//                 src={card.image}
//                 className="w-full h-40 object-cover"
//               />

//               <div className="p-6">

//                 {/* CATEGORY */}

//                 <p className="text-xs font-semibold text-gray-500 mb-1">
//                   {card.category}
//                 </p>

//                 {/* TITLE */}

//                 <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                   {card.title}
//                 </h3>

//                 {/* DESCRIPTION */}

//                 <p className="text-gray-600 text-sm mb-4">
//                   {card.desc}
//                 </p>

//                 {/* KEY AREAS */}

//                 {card.areas.length > 0 && (
//                   <>
//                     <p className="text-xs font-semibold text-[#1a3d6d] mb-2">
//                       KEY FOCUS AREAS
//                     </p>

//                     <ul className="space-y-1 text-sm text-gray-600">
//                       {card.areas.map((area, i) => (
//                         <li key={i}>• {area}</li>
//                       ))}
//                     </ul>
//                   </>
//                 )}

//               </div>

//             </div>
//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }














"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, Shield, Beaker, Rocket, Car, Link2, Box, Search, X, Zap } from "lucide-react";

const researchCards = [
  { id: "01", icon: <Cpu />, category: "AI & ML", title: "Artificial Intelligence", desc: "Advanced neural networks for real-time anomaly detection and predictive industrial modeling.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
  { id: "02", icon: <Shield />, category: "CYBER", title: "Cybersecurity", desc: "Next-gen threat intelligence and zero-day defense mechanisms for enterprise infrastructure.", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
  { id: "03", icon: <Beaker />, category: "IOT SEC", title: "IoT & OT Security", desc: "Hardening critical infrastructure and industrial control systems against sophisticated edge attacks.", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
  { id: "04", icon: <Rocket />, category: "SPACE", title: "Space Tech", desc: "Researching secure satellite communications and telemetry protocols for low-earth orbit assets.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" },
  { id: "05", icon: <Car />, category: "AUTO", title: "Automotive", desc: "V2X (Vehicle-to-Everything) encryption and securing ECU firmware over-the-air updates.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3" },
  { id: "06", icon: <Link2 />, category: "BLOCKCHAIN", title: "Blockchain", desc: "Immutable ledger technology for supply chain transparency and decentralized identity management.", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0" },
  { id: "07", icon: <Box />, category: "TWIN", title: "Digital Twin", desc: "High-fidelity virtual replicas of physical systems for risk-free stress testing and optimization.", image: "https://images.unsplash.com/photo-1677442135722-5f2a0db2e8cc" },
  { id: "08", icon: <Search />, category: "FORENSICS", title: "Forensics", desc: "Deep-packet inspection and multi-layered digital evidence recovery for complex breach analysis.", image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f" },
];

export default function NexusBento() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedId) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [selectedId]);

  return (
    <section className="w-full py-32 bg-[#fcfcfc] font-sans relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECTION HEADER */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-[1px] w-8 bg-blue-500" />
              <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-blue-500 font-bold">Lab_Capabilities</span>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-bold text-[#1a3d6d] tracking-tighter leading-[0.9]">
              Research <span className="font-serif italic font-light text-blue-500">Hub</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-xs font-light text-lg border-l border-zinc-200 pl-6">
            Pioneering digital frontiers through disciplined R&D and rapid prototyping.
          </p>
        </div>

        {/* STATIC GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {researchCards.map((card) => (
            <motion.div
              layoutId={`card-container-${card.id}`}
              key={card.id}
              onClick={() => setSelectedId(card.id)}
              whileHover={{ y: -5 }}
              className="relative h-80 rounded-[2.5rem] bg-white border border-zinc-100 p-10 cursor-pointer group overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              <div className="relative z-10 flex flex-col justify-between h-full">
                <motion.div 
                   layoutId={`icon-box-${card.id}`}
                   className="p-4 bg-zinc-50 w-fit rounded-2xl text-zinc-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors duration-500"
                >
                  {card.icon}
                </motion.div>
                <div>
                  <motion.span layoutId={`cat-${card.id}`} className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase block mb-1">
                    {card.category}
                  </motion.span>
                  <motion.h3 layoutId={`title-${card.id}`} className="text-2xl font-bold text-[#1a3d6d] tracking-tight leading-tight">
                    {card.title}
                  </motion.h3>
                </div>
              </div>
              
              <motion.img 
                layoutId={`img-${card.id}`}
                src={card.image} 
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-10 transition-opacity duration-700 scale-110 group-hover:scale-100" 
              />
            </motion.div>
          ))}
        </div>

        {/* EXPANDED OVERLAY */}
        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-[#1a3d6d]/20 backdrop-blur-2xl"
              />

              <motion.div
                layoutId={`card-container-${selectedId}`}
                className="relative w-full max-w-5xl bg-white rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row h-fit min-h-[600px] z-[101]"
              >
                {/* Image Section */}
                <div className="lg:w-5/12 relative h-80 lg:h-auto overflow-hidden">
                  <motion.img 
                    layoutId={`img-${selectedId}`}
                    src={researchCards.find(c => c.id === selectedId)?.image} 
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white lg:hidden" />
                </div>

                {/* Content Section */}
                <div className="lg:w-7/12 p-10 lg:p-20 flex flex-col justify-center relative bg-white">
                  <motion.button 
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    onClick={() => setSelectedId(null)}
                    className="absolute top-10 right-10 p-3 bg-zinc-50 rounded-full text-zinc-400 hover:text-[#1a3d6d] hover:bg-zinc-100 transition-all"
                  >
                    <X size={20} />
                  </motion.button>

                  <motion.div layoutId={`icon-box-${selectedId}`} className="mb-8 p-5 bg-blue-50 w-fit rounded-3xl text-blue-600">
                    {researchCards.find(c => c.id === selectedId)?.icon}
                  </motion.div>

                  <motion.span layoutId={`cat-${selectedId}`} className="font-mono text-[10px] tracking-[0.5em] text-blue-500 uppercase font-bold mb-4 block">
                    {researchCards.find(c => c.id === selectedId)?.category}
                  </motion.span>
                  
                  <motion.h3 layoutId={`title-${selectedId}`} className="text-4xl lg:text-6xl font-bold text-[#1a3d6d] mb-8 tracking-tighter leading-[1.1]">
                    {researchCards.find(c => c.id === selectedId)?.title}
                  </motion.h3>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-zinc-500 text-xl font-light leading-relaxed mb-12"
                  >
                    {researchCards.find(c => c.id === selectedId)?.desc}
                  </motion.p>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap gap-4"
                  >
                    <button className="flex items-center gap-3 bg-[#1a3d6d] text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg shadow-blue-900/20">
                      Explore Module <ArrowUpRight size={18} />
                    </button>
                    <button className="flex items-center gap-3 bg-zinc-50 text-zinc-500 px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-zinc-100 transition-colors">
                      Technical Docs <Zap size={16} />
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}