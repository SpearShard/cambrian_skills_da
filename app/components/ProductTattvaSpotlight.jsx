// "use client";

// import Link from "next/link";

// export default function ProductSpotlightSection() {
//   return (
//     <section id='product' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* BLUE CONTAINER */}

//         <div className="bg-gradient-to-b from-[#274a84] to-[#3a5f9c] rounded-3xl p-12 lg:p-16 grid lg:grid-cols-2 gap-16 items-center text-white">

//           {/* LEFT CONTENT */}

//           <div>

//             {/* BADGE */}

//             <div className="inline-flex items-center gap-2 border border-white/30 rounded-full px-4 py-2 text-xs font-semibold mb-6">
//               <span className="w-2 h-2 bg-green-400 rounded-full"></span>
//               PRODUCT SPOTLIGHT
//             </div>

//             {/* TITLE */}

//             <h2 className="text-3xl lg:text-4xl font-bold mb-6">
//               TATTVA VOC Biometric Authentication
//             </h2>

//             {/* DESCRIPTION */}

//             <p className="text-white/80 leading-relaxed mb-8 max-w-lg">
//               TATTVA is our AI-driven VOC-based biometric authentication system
//               delivering contactless, hygienic, and highly secure identity
//               validation with anti-spoofing intelligence.
//             </p>

//             {/* BUTTON */}

//             <Link
//   href="/product/tattva"
//   className="border border-white/30 rounded-full px-6 py-3 hover:bg-white/10 transition inline-block"
// >
//   View Product Details
// </Link>

//           </div>

//           {/* RIGHT PRODUCT CARD */}

//           <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden">

//             {/* IMAGE */}

//             <img
//               src="https://www.cstcs.in/tattva.jpeg"
//               className="w-full h-56 object-cover"
//             />

//             {/* TEXT */}

//             <div className="p-6">

//               <h3 className="font-semibold text-lg mb-2">
//                 VOC-Based Security for Critical Environments
//               </h3>

//               <p className="text-white/80 text-sm">
//                 Built for healthcare, high-security facilities, enterprise
//                 access control, and mission-critical verification.
//               </p>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }















"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Scan, Shield, Activity, ChevronRight, Fingerprint, Zap, Lock, Globe } from "lucide-react";

export default function TattvaTactileWide() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  // Smooth Parallax for a premium feel
  const yText = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yCubicle = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section 
    id="product"
      ref={targetRef}
      className="relative w-full min-h-screen bg-[#f3f6fa] text-[#224682] py-24 px-6 lg:px-16 overflow-hidden font-sans"
    >
      {/* 01. BACKGROUND ARCHITECTURAL LAYER */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `linear-gradient(#224682 1px, transparent 1px), linear-gradient(90deg, #224682 1px, transparent 1px)`, backgroundSize: '100px 100px' }} 
      />
      
      <motion.div 
        style={{ y: yText }}
        className="absolute inset-0 flex justify-center items-center pointer-events-none select-none opacity-[0.05]"
      >
        <h2 className="text-[20vw] font-bold tracking-tighter uppercase">INFRASTRUCTURE</h2>
      </motion.div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        
        {/* 02. HEADER: Palpable System Specs */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8 border-b border-[#224682]/10 pb-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[#224682] font-bold text-[10px] tracking-[0.5em] uppercase mb-4">
              <div className="w-2 h-2 rounded-full bg-[#224682] animate-pulse" /> Protocol T-V2.0
            </div>
            <h3 className="text-5xl lg:text-8xl font-bold tracking-tighter leading-[0.9]">
              TATTVA <span className="font-serif italic font-light opacity-40 italic">Biometrics</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <span className="block text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Status</span>
              <span className="text-sm font-bold uppercase tracking-tighter">System Ready</span>
            </div>
            <div>
              <span className="block text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Node</span>
              <span className="text-sm font-bold uppercase tracking-tighter">Secure_Edge_01</span>
            </div>
          </div>
        </div>

        {/* 03. THE WIDE STAGE */}
        <div className="relative flex justify-center items-center min-h-[700px]">
          
          {/* MAIN HARDWARE IMAGE - Widened for impact */}
          <motion.div 
            style={{ y: yImage }}
            className="relative z-10 w-full max-w-[1100px] h-[500px] lg:h-[650px] rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl shadow-[#224682]/10 bg-white"
          >
            <img 
              src="https://www.cstcs.in/tattva.jpeg" 
              className="w-full h-full object-cover grayscale brightness-105 contrast-110"
              alt="Tattva Hardware Wide"
            />
            {/* Soft Ambient Overlay instead of Scan Line */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#224682]/10 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* 04. INFO CUBICLES - Strategically Placed and Fully Visible */}
          
          {/* Top Left: Analysis */}
          <motion.div style={{ y: yCubicle }} className="absolute -top-10 left-0 lg:left-[10%] z-30 w-full max-w-[280px]">
            <div className="bg-white p-8 rounded-[2rem] border border-[#224682]/5 shadow-xl shadow-[#224682]/5">
              <Activity className="text-[#224682] mb-4" size={24} />
              <h4 className="text-lg font-bold mb-2 tracking-tight">VOC Mapping</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">Molecular signature detection through non-invasive atmospheric profiling.</p>
            </div>
          </motion.div>

          {/* Top Right: Security */}
          <motion.div style={{ y: yCubicle }} className="absolute -top-5 right-0 lg:right-[10%] z-30 w-full max-w-[280px]">
            <div className="bg-[#224682] p-8 rounded-[2rem] text-white shadow-2xl">
              <Lock className="text-white/50 mb-4" size={24} />
              <h4 className="text-lg font-bold mb-2 tracking-tight">Anti-Spoofing</h4>
              <p className="text-xs text-white/70 leading-relaxed">Integrated liveness detection prevents 3D-mask and deepfake bypass attempts.</p>
            </div>
          </motion.div>

          {/* Bottom Left: Compliance */}
          <motion.div style={{ y: yCubicle }} className="absolute -bottom-10 left-0 lg:left-[5%] z-30 w-full max-w-[280px]">
            <div className="bg-white p-8 rounded-[2rem] border border-[#224682]/5 shadow-xl shadow-[#224682]/5">
              <Globe className="text-[#224682] mb-4" size={24} />
              <h4 className="text-lg font-bold mb-2 tracking-tight">Global Standard</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">Compliant with HIPAA, GDPR, and mission-critical enterprise protocols.</p>
            </div>
          </motion.div>

          {/* Bottom Right: Response */}
          <motion.div style={{ y: yCubicle }} className="absolute -bottom-5 right-0 lg:right-[5%] z-30 w-full max-w-[280px]">
            <div className="bg-white p-8 rounded-[2rem] border border-[#224682]/5 shadow-xl shadow-[#224682]/5">
              <Zap className="text-[#224682] mb-4" size={24} />
              <h4 className="text-lg font-bold mb-2 tracking-tight">Hyper-Speed</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">0.4-second response time for high-throughput sterile environments.</p>
            </div>
          </motion.div>

        </div>

        {/* 05. FOOTER: Palpable Conclusion */}
        <div className="mt-32 flex flex-col lg:flex-row justify-between items-center bg-white p-12 lg:p-16 rounded-[4rem] border border-[#224682]/5 shadow-sm">
          <div className="max-w-2xl mb-10 lg:mb-0">
            <h4 className="text-3xl font-bold mb-6 leading-tight">The intersection of <span className="text-[#224682]">AI sensing</span> and architectural security.</h4>
            <p className="text-zinc-500 font-medium max-w-lg">Designed for environments where identity is critical and contact is prohibited. TATTVA provides a seamless, invisible layer of protection.</p>
          </div>
          
          <Link href="/product/tattva" className="inline-block  shrink-0">
  <motion.button 
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="group flex items-center cursor-pointer gap-8 bg-[#224682] text-white px-12 py-7 rounded-full font-bold text-xs uppercase tracking-[0.3em] hover:bg-black transition-all shadow-xl shadow-[#224682]/20"
  >
    Initialize specs 
    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
  </motion.button>
</Link>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>
  );
}