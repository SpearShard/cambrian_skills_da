'use client'

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef} from "react";
import { ShieldCheck, Download, Users, Fingerprint,Target, Activity, Globe, Cpu } from "lucide-react";
import { Maximize2, Scan, Database, Zap, BrainCircuit, HardDrive } from "lucide-react";
import {ArrowUpRight } from "lucide-react";
import {  FlaskConical} from "lucide-react";
import { 
  BeakerIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  ArrowUpRightIcon, 
  FingerPrintIcon,
  GlobeAltIcon,
  SparklesIcon, 
  HandRaisedIcon, 
  LockClosedIcon, 
  BoltIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";



export default function TattvaPage() {
const hardwareSpecs = [
    { icon: <Scan size={18} />, label: "OPTICAL_ARRAY", detail: "High-Precision VOC Sensor" },
    { icon: <Cpu size={18} />, label: "NEURAL_CORE", detail: "Edge AI Processing Unit" },
    { icon: <Database size={18} />, label: "ENCRYPTION", detail: "Hardware-Level AES-256" },
  ];

 const products = [
    {
      title: "VOC Analysis Engine",
      desc: "Real-time chemical signature detection and molecular processing.",
      img: "https://www.cstcs.in/Images/ai-ml.jpg",
      icon: <BeakerIcon className="w-6 h-6" />,
      grid: "lg:col-span-8 lg:row-span-1",
      tag: "MOLECULAR_SCAN"
    },
    {
      title: "AI Recognition",
      desc: "Advanced neural networks for identity scoring.",
      img: "https://www.cstcs.in/Images/ai.jpg",
      icon: <CpuChipIcon className="w-6 h-6" />,
      grid: "lg:col-span-4 lg:row-span-2",
      tag: "NEURAL_LINK"
    },
    {
      title: "Multi-Layer Security",
      desc: "Anti-spoofing and liveness detection built into the core.",
      img: "https://www.cstcs.in/Images/cybersecurity.jpg",
      icon: <ShieldCheckIcon className="w-6 h-6" />,
      grid: "lg:col-span-8 lg:row-span-1",
      tag: "SPOOF_GUARD"
    },
  ];

  const faqs = [
    { 
      title: "AI-Powered Authentication", 
      desc: "Neural networks trained on complex molecular signatures for zero-error identity validation.",
      icon: <SparklesIcon className="w-6 h-6" /> 
    },
    { 
      title: "Advanced Anti-Spoofing", 
      desc: "Detection of synthetic VOC profiles to prevent sophisticated biometric bypass attempts.",
      icon: <ShieldCheckIcon className="w-6 h-6" /> 
    },
    { 
      title: "Dual Mode Security", 
      desc: "Flexible deployment options including standalone hardware or integrated cloud-API nodes.",
      icon: <FingerPrintIcon className="w-6 h-6" /> 
    },
    { 
      title: "Contactless and Hygienic", 
      desc: "Purely atmospheric sensing—no physical contact required, ideal for high-traffic environments.",
      icon: <HandRaisedIcon className="w-6 h-6" /> 
    },
    { 
      title: "Privacy and Security", 
      desc: "Data is hashed at the hardware level; no raw biometric signatures ever leave the local node.",
      icon: <LockClosedIcon className="w-6 h-6" /> 
    },
    { 
      title: "Fast and Reliable", 
      desc: "Sub-millisecond processing times ensure seamless flow without compromising security integrity.",
      icon: <BoltIcon className="w-6 h-6" /> 
    }
  ];


  return (
    <main className="bg-[#f3f6fa] ">

      <div className=" space-y-24">

        {/* HERO */}

       <section className="w-full py-24 px-6 lg:px-12 bg-[#fcfdfe] font-sans overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* THE WIDE PILL: Industrial Architecture */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative bg-[#1a3461] rounded-[4rem] p-4 lg:p-8 overflow-hidden shadow-2xl shadow-[#224682]/20 border border-white/10"
        >
          {/* Subtle Background Infrastructure */}
          
          
          {/* BENTO GRID LAYOUT */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-4">
            
            {/* COLUMN 1: BRANDING (Span 4) */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-[3rem] p-10 flex flex-col justify-between border border-white/10 group">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-300">
                    <Fingerprint size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">System_ID</span>
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">TATTVA_v4.0</span>
                  </div>
                </div>
                <h2 className="text-6xl font-bold text-white tracking-tighter leading-none mb-4">
                  TATTVA <br />
                  <span className="font-serif italic font-light opacity-30 text-blue-200">Biometrics.</span>
                </h2>
              </div>
              <div className="flex items-center gap-2 text-green-400 font-mono text-[9px] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                Sensor_Array_Online
              </div>
            </div>

            {/* COLUMN 2: INTELLIGENCE (Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* DESCRIPTION BOX */}
              <div className="flex-grow bg-white/5 backdrop-blur-md rounded-[3rem] p-10 border border-white/10">
                <p className="text-blue-100/70 text-lg leading-relaxed font-medium">
                  An advanced AI-driven <span className="text-white">VOC biometric system</span> delivering contactless, hygienic identity validation through high-fidelity signature analysis.
                </p>
              </div>
              
              {/* MINI STATS BENTO */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-[2.5rem] p-6 border border-white/10 flex items-center gap-4">
                  <Activity size={18} className="text-blue-400 opacity-40" />
                  <div>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Precision</p>
                    <p className="text-sm font-bold text-white">99.98%</p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-[2.5rem] p-6 border border-white/10 flex items-center gap-4">
                  <Globe size={18} className="text-blue-400 opacity-40" />
                  <div>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Latency</p>
                    <p className="text-sm font-bold text-white">0.42ms</p>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 3: ACTIONS (Span 3) */}
            <div className="lg:col-span-3 bg-white/5 backdrop-blur-md rounded-[3rem] p-8 border border-white/10 flex flex-col gap-3 justify-center">
              <Link href="/tattva.pdf" target="_blank" className="w-full">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-between bg-white text-[#1a3461] px-8 py-6 rounded-[2rem] font-bold text-xs uppercase tracking-widest shadow-xl transition-all"
                >
                  Brochure
                  <Download size={16} />
                </motion.button>
              </Link>

              <button className="w-full flex items-center justify-between border border-white/10 text-white px-8 py-6 rounded-[2rem] font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
                Directorate
                <Users size={16} />
              </button>

              <div className="mt-4 pt-6 border-t border-white/5 flex justify-between items-center px-2">
                <Cpu size={14} className="text-white/20" />
                <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">Auth_Encrypted</span>
                <ShieldCheck size={14} className="text-white/20" />
              </div>
            </div>

          </div>
        </motion.div>

        {/* EXTERNAL LABELS */}
        <div className="mt-6 flex justify-between items-center px-10 opacity-20">
           <div className="text-[9px] font-mono text-[#224682] uppercase tracking-[0.6em]">TATTVA_ARCHITECTURE_v4.1</div>
           <div className="w-24 h-[1px] bg-[#224682]" />
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>

        {/* TATTVA IN ACTION */}

        <section className="w-full min-h-screen bg-[#fcfdfe] p-[5vw] font-sans flex flex-col overflow-hidden">
      
      {/* TOP STATUS STRIP (Edge-to-Edge) */}
      <div className="w-full border-b border-zinc-100 py-6 px-8 lg:px-12 flex justify-between items-center bg-white z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-[#224682] rounded-full animate-pulse" />
             <span className="text-[10px] font-bold text-[#224682] tracking-[0.4em] uppercase">Status: Live_Feed</span>
          </div>
          <div className="h-4 w-[1px] bg-zinc-200" />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Node_ID: CIT_BLR_0042</span>
        </div>
        <div className="flex items-center gap-4 text-[9px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
          <span>Lat: 12.9716° N</span>
          <span>Long: 77.5946° E</span>
        </div>
      </div>

      {/* MAIN WIDE CONTENT */}
      <div className="flex-grow flex flex-col lg:flex-row w-full">
        
        {/* LEFT PANEL: THE VISUAL (60% Width) */}
        <div className="lg:w-[60%] relative h-[50vh] lg:h-auto group bg-zinc-50 border-r border-zinc-100">
          <img
            src="https://www.cstcs.in/Images/tattva.jpeg"
            alt="TATTVA Biometric Device"
            className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
          />
          
          {/* SENSOR HUD OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a3461]/20 to-transparent pointer-events-none" />
          
          {/* FLOATING SCANNER TAGS */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute top-12 left-12 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-zinc-100 shadow-2xl space-y-4"
          >
             <div className="flex items-center gap-3 text-[#1a3461]">
                <Target size={20} className="animate-spin-slow" />
                <span className="text-xs font-bold uppercase tracking-widest">Target_Acquired</span>
             </div>
             <div className="h-[1px] w-full bg-zinc-100" />
             <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-3 h-1 bg-[#1a3461]/20 rounded-full" />)}
             </div>
          </motion.div>

          <div className="absolute bottom-12 right-12">
             <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-4 rounded-full text-white border border-white/20 transition-all">
                <Maximize2 size={24} />
             </button>
          </div>
        </div>

        {/* RIGHT PANEL: THE DATA (40% Width) */}
        <div className="lg:w-[40%] bg-white p-12 lg:p-24 flex flex-col justify-between">
          
          <div className="space-y-12">
            <div>
              <h2 className="text-7xl lg:text-[100px] font-bold text-[#224682] tracking-tighter leading-[0.8] mb-8">
                ACTION <br />
                <span className="font-serif italic font-light opacity-20 text-[#224682]">Deployment.</span>
              </h2>
              <p className="text-zinc-500 text-xl font-medium leading-relaxed max-w-md">
                A practical VOC biometric system engineered for high-security environments and seamless identity verification.
              </p>
            </div>

            {/* BENTO-STYLE SPEC LIST */}
            <div className="space-y-6">
              {hardwareSpecs.map((spec, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center justify-between py-6 border-b border-zinc-100 group cursor-default"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-[#224682] opacity-30 group-hover:opacity-100 transition-opacity">
                       {spec.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest mb-1">{spec.label}</p>
                      <p className="text-lg font-bold text-[#224682] tracking-tight">{spec.detail}</p>
                    </div>
                  </div>
                  <Zap size={16} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* FOOTER CALLOUT */}
          <div className="pt-12">
             <div className="bg-[#1a3461] p-8 rounded-[2.5rem] text-white flex items-center justify-between group hover:bg-black transition-all cursor-pointer shadow-xl shadow-[#1a3461]/20">
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-white/10 rounded-xl">
                      <Database size={20} />
                   </div>
                   <span className="text-xs font-bold uppercase tracking-[0.2em]">Access Deployment Logs</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                   <Maximize2 size={16} />
                </div>
             </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>

        {/* WHAT IS VOC */}

       <section className="w-full py-32 px-6 lg:px-20 bg-white font-sans border-t border-zinc-100">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-16">
        
        {/* LEFT: THE COMMANDING TITLE (Span 6) */}
        <div className="lg:col-span-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-[110px] font-bold text-[#1a3d6d] tracking-tighter leading-[0.8] mb-8"
          >
            THE VOC <br />
            <span className="font-serif italic font-light opacity-20">Signature.</span>
          </motion.h2>
          
          <div className="h-[2px] w-24 bg-[#1a3d6d]" />
        </div>

        {/* RIGHT: THE CORE EXPLANATION (Span 6) */}
        <div className="lg:col-span-6 lg:pt-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <h3 className="text-xl font-bold text-[#1a3d6d] uppercase tracking-[0.4em] opacity-40">
              What is VOC-Based Biometric Authentication?
            </h3>
            
            <p className="text-[#1a3d6d]/70 text-2xl lg:text-3xl font-medium leading-[1.4] tracking-tight">
              Every human emits a unique pattern of Volatile Organic Compounds. 
              TATTVA captures and analyzes these profiles using AI to create a 
              secure biometric identity resistant to spoofing and liveness bypass attacks.
            </p>
            
            <div className="pt-8 flex gap-12 text-[10px] font-mono text-zinc-300 uppercase tracking-widest">
               <span>Classification: Molecular</span>
               <span>Level: Tier_1_Auth</span>
            </div>
          </motion.div>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>

        {/* PRODUCT FEATURES */}

       <section className="w-full py-32 px-6 lg:px-12 bg-[#fcfdfe] font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* MINIMALIST HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-baseline mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[#1a3461] font-bold text-[10px] tracking-[0.5em] uppercase mb-6">
              <FingerPrintIcon className="w-4 h-4" /> 
              Proprietary_Tech_Stack
            </div>
            <h2 className="text-6xl lg:text-[90px] font-bold text-[#1a3461] tracking-tighter leading-[0.85]">
              PRECISION <br />
              <span className="font-serif italic font-light text-zinc-300">Biometrics.</span>
            </h2>
          </div>
          <div className="lg:w-1/3">
             <p className="text-zinc-400 text-lg leading-relaxed font-medium">
               Integrating molecular science with deep learning to create the most secure identity gateway on the market.
             </p>
          </div>
        </div>

        {/* THE BENTO MATRIX (Light Version) */}
        <div className="grid lg:grid-cols-12 lg:grid-rows-2 gap-4 h-[750px]">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-[2.5rem] overflow-hidden group bg-white border border-zinc-100 shadow-sm hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500 ${product.grid}`}
            >
              {/* IMAGE LAYER: Light & Airy */}
              <div className="absolute inset-0">
                <img 
                  src={product.img} 
                  alt={product.title}
                  className="w-full h-full object-cover grayscale-[1] opacity-10 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                {/* Clean Light Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent group-hover:from-[#1a3461]/90 group-hover:to-transparent transition-colors duration-500" />
              </div>

              {/* DATA STRIP (TOP) */}
              <div className="absolute top-8 left-8 right-8 flex justify-between items-center z-20">
                 <span className="text-[9px] font-mono text-[#1a3461] group-hover:text-white/50 tracking-[0.3em] uppercase transition-colors">
                   {product.tag}
                 </span>
                 <ArrowUpRightIcon className="w-5 h-5 text-zinc-300 group-hover:text-white transition-colors" />
              </div>

              {/* CONTENT BLOCK (BOTTOM) */}
              <div className="absolute bottom-10 left-10 right-10 z-20 transition-all duration-500 group-hover:translate-y-[-5px]">
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-[#f8fafc] group-hover:bg-white/10 rounded-2xl text-[#1a3461] group-hover:text-white border border-zinc-100 group-hover:border-white/20 transition-all">
                    {product.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#1a3461] group-hover:text-white tracking-tight transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-zinc-400 group-hover:text-white/60 text-xs leading-relaxed max-w-[280px] font-medium mt-1">
                      {product.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* TECHNICAL ANCHOR (Hidden by default) */}
              <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-10 transition-opacity">
                <GlobeAltIcon className="w-24 h-24 text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ANALYTICS LOG */}
        <div className="mt-16 flex flex-wrap justify-between items-center px-10 pt-10 border-t border-zinc-100 opacity-40">
           <div className="text-[9px] font-mono text-[#1a3461] uppercase tracking-[0.5em]">TATTVA_ARCHITECTURE_v4.1</div>
           <div className="flex gap-10">
              <span className="text-[9px] font-mono text-[#1a3461] uppercase tracking-[0.2em]">Node: APAC_S1</span>
              <span className="text-[9px] font-mono text-[#1a3461] uppercase tracking-[0.2em]">Encryption: AES_256</span>
              <span className="text-[9px] font-mono text-green-600 uppercase tracking-[0.2em] font-bold">Stable</span>
           </div>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>

        {/* WHY CHOOSE */}

        <section className="w-full py-32 px-6 lg:px-20 bg-white font-sans border-t border-zinc-100">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-20">
        
        {/* LEFT: THE ANCHOR (Span 5) */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
          <div className="flex items-center gap-3 text-[#1a3461] font-bold text-[10px] tracking-[0.5em] uppercase mb-8">
            <div className="w-2 h-2 bg-[#1a3461] rounded-full" /> Decision_Matrix
          </div>
          <h2 className="text-6xl lg:text-8xl font-bold text-[#1a3461] tracking-tighter leading-[0.85] mb-10">
            WHY <br />
            <span className="font-serif italic font-light text-zinc-300">Choose TATTVA?</span>
          </h2>
          <p className="text-zinc-500 text-xl font-medium leading-relaxed max-w-sm">
            Beyond standard biometrics, TATTVA offers a future-proof identity gateway built for the world's most sensitive infrastructure.
          </p>
          
          <div className="mt-12 p-8 rounded-[2.5rem] bg-[#f8fafc] border border-zinc-100 flex items-center justify-between group cursor-pointer hover:bg-[#1a3461] transition-all duration-500">
             <span className="text-xs font-bold text-[#1a3461] group-hover:text-white uppercase tracking-widest">Download Whitepaper</span>
             <ChevronRightIcon className="w-5 h-5 text-[#1a3461] group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </div>

        {/* RIGHT: THE FEATURE STACK (Span 7) */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] border border-zinc-100 hover:border-[#1a3461]/20 hover:bg-[#fcfdfe] transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#f8fafc] text-[#1a3461] flex items-center justify-center mb-6 group-hover:bg-[#1a3461] group-hover:text-white transition-all">
                {faq.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1a3461] mb-3 tracking-tight">
                {faq.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                {faq.desc}
              </p>
              
              <div className="mt-6 pt-6 border-t border-zinc-50 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="text-[9px] font-mono text-[#1a3461] uppercase tracking-widest">Verified_Protocol</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* FOOTER LABEL */}
      <div className="mt-20 max-w-[1440px] mx-auto px-10 border-t border-zinc-50 pt-10 flex justify-between items-center opacity-20">
         <div className="text-[9px] font-mono uppercase tracking-[0.6em]">TATTVA_SECURITY_DIRECTIVE_v4.1</div>
         <div className="w-32 h-[1px] bg-[#1a3461]" />
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>

        {/* DEPLOYMENT */}

       <section className="w-full py-24 px-6 lg:px-12 bg-white font-sans overflow-hidden">
  <div className="max-w-[1600px] mx-auto">
    
    {/* MINIMALIST HEADER */}
    <div className="mb-16 flex justify-between items-end border-b border-zinc-100 pb-12">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-[#1a3d6d] uppercase tracking-[0.4em] mb-4">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" /> Deployment_Infrastructure
        </div>
        <h2 className="text-5xl lg:text-7xl font-bold text-[#1a3d6d] tracking-tighter">
          Operational <span className="font-serif italic font-light text-zinc-300">Verticals.</span>
        </h2>
      </div>
      <div className="hidden lg:block text-right">
        <p className="text-zinc-400 text-sm font-medium max-w-xs leading-relaxed">
          TATTVA is engineered to integrate seamlessly into the world's most demanding physical security loops.
        </p>
      </div>
    </div>

    {/* THE EXPANDING SLIT-SCAN GRID */}
    <div className="flex flex-col lg:flex-row w-full h-[600px] gap-2 lg:gap-0 border border-zinc-100 rounded-[3rem] overflow-hidden bg-zinc-50">
      
      {[
        { 
          title: "Healthcare", 
          subtitle: "Clinical Precision",
          desc: "Zero-contact molecular validation for sterile environments and sensitive patient data access.",
          img: "https://www.cstcs.in/Images/privacy.jpg",
          color: "bg-blue-500"
        },
        { 
          title: "Enterprise", 
          subtitle: "Tier-1 Access",
          desc: "Advanced identity scoring for corporate headquarters, R&D labs, and high-value data centers.",
          img: "https://www.cstcs.in/Images/privacy.jpg",
          color: "bg-[#1a3d6d]"
        },
        { 
          title: "Defense", 
          subtitle: "State Infrastructure",
          desc: "Anti-spoofing protocols for government facilities and secure military perimeters.",
          img: "https://www.cstcs.in/Images/privacy.jpg",
          color: "bg-black"
        }
      ].map((item, i) => (
        <div 
          key={i}
          className="relative flex-grow transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:flex-[2] group overflow-hidden border-r border-zinc-100 last:border-r-0"
        >
          {/* BACKGROUND IMAGE */}
          <img 
            src={item.img} 
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
          />
          
          {/* OVERLAY GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent group-hover:from-[#1a3d6d]/90 group-hover:to-transparent transition-all duration-500" />

          {/* VERTICAL LABEL (Shows when collapsed) */}
          <div className="absolute top-12 left-12 group-hover:opacity-0 transition-opacity duration-300">
             <span className="text-[10px] font-bold text-[#1a3d6d] uppercase tracking-[0.5em] origin-left">
               {item.subtitle}
             </span>
          </div>

          {/* CONTENT (Reveals when expanded) */}
          <div className="absolute bottom-12 left-12 right-12 z-20">
            <div className="mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
               <div className={`w-10 h-1 rounded-full ${item.color}`} />
            </div>
            
            <h3 className="text-3xl font-bold text-[#1a3d6d] group-hover:text-white transition-colors duration-500 mb-4 tracking-tight">
              {item.title}
            </h3>
            
            <p className="text-[#1a3d6d]/60 group-hover:text-white/70 text-sm leading-relaxed max-w-xs font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-200">
              {item.desc}
            </p>
          </div>

          {/* TECH DECOR (TOP RIGHT) */}
          <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
             <div className="text-[40px] font-bold text-white tracking-tighter italic font-serif">
                0{i+1}
             </div>
          </div>
        </div>
      ))}
    </div>

    {/* STATUS BAR */}
    <div className="mt-12 flex justify-between items-center px-10 text-[9px] font-mono text-zinc-300 uppercase tracking-[0.5em]">
       <span>Verified_Network: TATTVA_GLOBAL</span>
       <div className="flex gap-4 items-center">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span>Active_Encryption: 256_AES</span>
       </div>
    </div>

  </div>
</section>

        {/* MAJOR APPLICATIONS */}

<section className="w-full py-32 px-6 lg:px-20 bg-white font-sans border-t border-zinc-100">
  <div className="max-w-[1440px] mx-auto">
    
    {/* SECTION HEADER: LEFT-ALIGNED WITH DATA TAG */}
    <div className="mb-20">
      <div className="flex items-center gap-3 text-[#1a3d6d] font-bold text-[10px] tracking-[0.5em] uppercase mb-6">
        <div className="w-2 h-2 bg-blue-500 rounded-full" /> Implementation_Scalability
      </div>
      <h2 className="text-5xl lg:text-7xl font-bold text-[#1a3d6d] tracking-tighter leading-[0.9]">
        Major <br />
        <span className="font-serif italic font-light text-zinc-300">Applications.</span>
      </h2>
    </div>

    {/* THE BLUEPRINT GRID (2x2) */}
    <div className="grid md:grid-cols-2 gap-px bg-zinc-100 border border-zinc-100 rounded-[3rem] overflow-hidden shadow-2xl shadow-zinc-200/50">
      
      {[
        {
          title: "Healthcare Security",
          desc: "Prevents patient identity fraud, secures records, and supports accurate clinical authentication workflows.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>,
          tag: "CLINICAL_NODE"
        },
        {
          title: "High-Security Facilities",
          desc: "Defense, government, data centers, and labs gain strong authentication resistant to advanced spoofing.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>,
          tag: "DEFENSE_PROTOCOL"
        },
        {
          title: "Enterprise Access",
          desc: "Secure employee entry, attendance verification, and restricted zone access with minimal friction.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-2.123-7.408c-.294 0-.58.035-.857.101V6.25a2.25 2.25 0 0 0-2.25-2.25h-15a2.25 2.25 0 0 0-2.25 2.25v11.418c0 1.127.304 2.236.904 3.157a4.09 4.09 0 0 0 3.72 1.9c.533 0 1.05-.104 1.524-.306h.003c.633-.27 1.222-.655 1.739-1.141a4.28 4.28 0 0 0 3.033-1.238 4.28 4.28 0 0 0 3.032 1.238Z" /></svg>,
          tag: "SaaS_GATEWAY"
        },
        {
          title: "Financial Systems",
          desc: "Enhances transaction security, reduces fraud, and strengthens identity verification for sensitive operations.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
          tag: "FIN_SEC_NODE"
        }
      ].map((app, i) => (
        <div 
          key={i} 
          className="group relative bg-white p-12 lg:p-16 hover:bg-[#fcfdfe] transition-all duration-500 overflow-hidden"
        >
          {/* TECHNICAL BACKDROP (The "Scan" Line) */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-10">
              <div className="w-14 h-14 rounded-2xl bg-[#f8fafc] text-[#1a3d6d] flex items-center justify-center border border-zinc-100 group-hover:bg-[#1a3d6d] group-hover:text-white transition-all duration-500">
                {app.icon}
              </div>
              <span className="text-[10px] font-mono text-zinc-300 group-hover:text-[#1a3d6d] transition-colors tracking-widest uppercase">
                {app.tag}
              </span>
            </div>

            <h3 className="text-3xl font-bold text-[#1a3d6d] mb-4 tracking-tight">
              {app.title}
            </h3>
            
            <p className="text-zinc-500 text-base leading-relaxed max-w-sm font-medium">
              {app.desc}
            </p>

            <div className="mt-auto pt-10 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-[9px] font-bold text-[#1a3d6d] uppercase tracking-widest">Deploy Architecture</span>
               <div className="w-8 h-[1px] bg-[#1a3d6d]" />
            </div>
          </div>

          {/* BACKGROUND DECOR */}
          <div className="absolute -bottom-10 -right-10 text-zinc-50 group-hover:text-blue-50 transition-colors pointer-events-none">
            <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
          </div>
        </div>
      ))}
    </div>

    {/* SYSTEM FOOTER */}
    <div className="mt-12 flex justify-between items-center px-10 text-[9px] font-mono text-zinc-300 uppercase tracking-[0.6em]">
       <span>Infrastructure_Deployment_Loop</span>
       <div className="flex gap-4">
          <span className="text-[#1a3d6d]">Verified</span>
          <span>Scalable</span>
       </div>
    </div>

  </div>
</section>

        {/* FINAL CTA */}

        <section className="w-full py-24 px-6 lg:px-20 bg-white font-sans">
  <div className="max-w-[1440px] mx-auto">
    
    {/* THE BENTO PILL: A single unified shape */}
    <div className="relative w-full flex flex-col lg:flex-row bg-[#1a3d6d] rounded-[5rem] overflow-hidden shadow-2xl shadow-blue-900/20 border border-white/5">
      
      {/* SECTION 1: THE COMMAND CENTER (Left Curve) */}
      <div className="flex-[1.4] p-12 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10 relative">
        <div className="inline-flex items-center gap-2 text-[10px] font-bold text-blue-400 border border-blue-400/20 px-3 py-1 rounded-full w-fit mb-8 tracking-widest uppercase bg-blue-400/5">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Ready_to_Deploy
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tighter leading-none mb-6">
          Secure Your <br />
          <span className="font-serif italic font-light text-blue-200/40">Operations.</span>
        </h2>
        
        <p className="text-blue-100/60 text-sm mb-10 max-w-xs font-medium leading-relaxed">
          Transform authentication with next-gen VOC biometrics. Seamlessly integrate molecular intelligence.
        </p>

        <div className="flex flex-wrap gap-3">
          <a href="/tattva.pdf" className="bg-white text-[#1a3d6d] px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-blue-50 transition-colors">
            Brochure
          </a>
          <button className="bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-white/10 transition-colors">
            Consultation
          </button>
        </div>
      </div>

      {/* SECTION 2: THE TECH MATRIX (Middle Block) */}
      <div className="flex-1 p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 bg-white/[0.02]">
        <div className="space-y-8">
          {[
            { label: "Latency", value: "0.8s", icon: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" },
            { label: "Encryption", value: "AES-256", icon: "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" },
            { label: "Sensing", value: "VOC_Active", icon: "M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" }
          ].map((spec, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-blue-300 group-hover:bg-blue-500 group-hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d={spec.icon} />
                </svg>
              </div>
              <div>
                <p className="text-[9px] font-bold text-blue-200/40 uppercase tracking-widest">{spec.label}</p>
                <p className="text-sm font-bold text-white tracking-tight">{spec.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/5">
           <p className="text-[9px] font-mono text-white/20 uppercase tracking-[0.4em]">Node_Status: Online</p>
        </div>
      </div>

      {/* SECTION 3: THE SENSOR ARRAY (Right Curve) */}
      <div className="flex-[1.2] relative group overflow-hidden">
        <img 
          src="https://www.cstcs.in/Images/tattva.jpeg" 
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
          alt="TATTVA Hardware"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#1a3d6d]/80 via-transparent to-transparent opacity-60" />
        
        {/* TOP OVERLAY DATA */}
        <div className="absolute top-8 right-8 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <div className="text-[40px] font-bold text-white/10 tracking-tighter leading-none italic font-serif">v4.1</div>
        </div>

        {/* BOTTOM BADGE */}
        <div className="absolute bottom-8 left-8 right-8 p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-[9px] font-bold text-blue-200 uppercase tracking-widest mb-0.5">Hardware_Type</p>
                 <p className="text-xs font-bold text-white tracking-tight italic">Biometric_Interface</p>
              </div>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                   <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                 </svg>
              </div>
           </div>
        </div>
      </div>

    </div>

    {/* METADATA STRIP */}
    <div className="mt-8 flex justify-between items-center px-16 text-[9px] font-mono text-zinc-300 uppercase tracking-[0.6em]">
       <span>TATTVA_Core_Protocol</span>
       <div className="flex gap-8 items-center">
          <span className="hidden lg:block">Architecture_V4.1</span>
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
          <span className="text-[#1a3d6d] font-bold">Secure</span>
       </div>
    </div>
  </div>
</section>

      </div>

    </main>
  );
}