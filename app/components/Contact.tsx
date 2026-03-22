// "use client";

// import { MapPin, Mail, Phone } from "lucide-react";

// export default function ContactSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* BADGE */}

//         <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
//           <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//           GET IN TOUCH
//         </div>

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//           Start a Conversation with Our Team
//         </h2>

//         {/* SUBTITLE */}

//         <p className="text-gray-600 mb-14 max-w-2xl">
//           Have questions or a project in mind? Send us a message and we will
//           respond quickly.
//         </p>

//         {/* GRID */}

//         <div className="grid lg:grid-cols-2 gap-8">

//           {/* LEFT SIDE */}

//           <div className="flex flex-col gap-6">

//             {/* LOCATION */}

//             <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

//               <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <MapPin size={18} className="text-[#1a3d6d]" />
//               </div>

//               <div>
//                 <p className="font-semibold text-[#1a3d6d]">
//                   Our Location
//                 </p>

//                 <p className="text-sm text-gray-600">
//                   Cambridge Institute of Technology, Jai Bhuvaneshwari Layout Rd,
//                   SR Layout, Krishnarajapuram, Bengaluru, Karnataka - 560036
//                 </p>
//               </div>

//             </div>

//             {/* EMAIL */}

//             <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

//               <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <Mail size={18} className="text-[#1a3d6d]" />
//               </div>

//               <div>
//                 <p className="font-semibold text-[#1a3d6d]">
//                   Email Us
//                 </p>

//                 <p className="text-sm text-gray-600">
//                   ram@skillsda.com
//                 </p>
//               </div>

//             </div>

//             {/* PHONE */}

//             <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

//               <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <Phone size={18} className="text-[#1a3d6d]" />
//               </div>

//               <div>
//                 <p className="font-semibold text-[#1a3d6d]">
//                   Call Us
//                 </p>

//                 <p className="text-sm text-gray-600">
//                   +91 9500123029
//                 </p>
//               </div>

//             </div>

//             {/* MAP */}

//             <div className="rounded-xl overflow-hidden border border-gray-200">

//               <iframe
//                 src="https://maps.google.com/maps?q=Cambridge%20Institute%20of%20Technology%20Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 className="w-full h-60 border-0"
//                 loading="lazy"
//               />

//             </div>

//           </div>

//           {/* RIGHT SIDE */}

//           <div className="bg-white border border-gray-200 rounded-xl p-8">

//             <h3 className="font-semibold text-lg text-[#1a3d6d] mb-4">
//               Email Us Directly
//             </h3>

//             <p className="text-gray-600 mb-6">
//               No chat form is used currently. Please contact us by email.
//             </p>

//             <button className="bg-[#244a86] text-white px-6 py-3 rounded-full mb-6">
//               Email ram@skillsda.com
//             </button>

//             <p className="text-sm text-gray-600">
//               CC: thiru@skillsda.com
//             </p>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }











"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Fingerprint, ArrowUpRight, ShieldCheck, Globe, Cpu, Zap } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-40 px-6 lg:px-16 bg-[#fcfdfe] font-sans relative overflow-hidden">
      
      {/* AMBIENT BACKGROUND DECOR: The "Motherboard" Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#224682 1px, transparent 1px), linear-space(transparent 1px, #224682 1px)', backgroundSize: '60px 60px' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* TOP INTERFACE: Technical Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 text-[#224682] font-bold text-[10px] tracking-[0.6em] uppercase mb-8"
            >
              <Cpu size={14} className="animate-spin-slow" /> CORE_UPLINK_STABLE
            </motion.div>
            <h2 className="text-7xl lg:text-[120px] font-bold text-[#224682] tracking-tighter leading-[0.8] mb-4">
              SECURE <br />
              <span className="font-serif italic font-light opacity-20">Directives.</span>
            </h2>
          </div>
          
          <div className="lg:max-w-xs space-y-6 pt-4">
            <div className="h-[2px] w-12 bg-[#224682]" />
            <p className="text-[#224682]/70 font-medium text-sm leading-relaxed tracking-tight">
              Direct encrypted access to the TATTVA directorate. All communications are logged and secured within our Bangalore infrastructure.
            </p>
            <div className="flex gap-4 opacity-30">
               <div className="text-[10px] font-mono">NODE_01: ONLINE</div>
               <div className="text-[10px] font-mono">LAT_77.71</div>
            </div>
          </div>
        </div>

        {/* THE MAIN INTERFACE STACK */}
        <div className="grid lg:grid-cols-12 gap-4">
          
          {/* LEFT: THE DATA MODULES */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* MODULE 01: LOCATION */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white border border-[#224682]/10 p-12 rounded-[3rem] shadow-sm hover:shadow-2xl hover:shadow-[#224682]/5 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <MapPin size={120} />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#224682]/5 flex items-center justify-center text-[#224682] mb-10 group-hover:bg-[#224682] group-hover:text-white transition-colors duration-500">
                  <MapPin size={22} />
                </div>
                <h3 className="text-[11px] font-bold text-[#224682]/40 tracking-[0.4em] uppercase mb-6">Ground_Station</h3>
                <p className="text-[#224682] text-lg font-bold leading-tight">
                  Cambridge Institute of Technology,<br /> 
                  KR Puram, Bangalore,<br /> 
                  KA - 560036
                </p>
              </div>
            </motion.div>

            {/* MODULE 02: VOICE */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white border border-[#224682]/10 p-12 rounded-[3rem] shadow-sm hover:shadow-2xl hover:shadow-[#224682]/5 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#224682]/5 flex items-center justify-center text-[#224682] mb-10 group-hover:bg-[#224682] group-hover:text-white transition-colors duration-500">
                  <Phone size={22} />
                </div>
                <h3 className="text-[11px] font-bold text-[#224682]/40 tracking-[0.4em] uppercase mb-6">Voice_Channel</h3>
                <p className="text-[#224682] text-3xl font-bold tracking-tighter mb-2">
                  +91 9500123029
                </p>
                <div className="flex items-center gap-2 text-green-600 font-mono text-[10px] tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  OPERATIONAL [09:00 - 18:00]
                </div>
              </div>
            </motion.div>

            {/* MODULE 03: THE MAP (Full Width within sub-grid) */}
            <div className="md:col-span-2 h-[450px] rounded-[3.5rem] overflow-hidden border border-[#224682]/10 relative shadow-inner group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.65432!2d77.7126!3d13.0113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae110d7607755d%3A0x6b877f8623b7e77b!2sCambridge%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1640000000000"
                className="w-full h-full grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none border-[20px] border-white/40" />
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end pointer-events-none">
                <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-[#224682]/10 flex items-center gap-4">
                  <Globe size={16} className="text-[#224682] animate-spin-slow" />
                  <span className="text-[10px] font-bold text-[#224682] uppercase tracking-[0.2em]">Live_Location_Auth</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: THE COMMAND CENTER */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            <div className="flex-grow bg-[#224682] p-12 rounded-[3.5rem] text-white flex flex-col justify-between relative overflow-hidden group/card shadow-2xl shadow-[#224682]/20">
              {/* Subtle Scanning Light Effect */}
              <div className="absolute top-[-50%] left-0 w-full h-[200%] bg-gradient-to-b from-transparent via-white/5 to-transparent skew-y-12 translate-y-[-100%] group-hover/card:translate-y-[100%] transition-transform duration-[2000ms] ease-in-out pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-10">
                  <ShieldCheck size={20} className="text-white opacity-40" />
                  <span className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-40">Secure_Relay</span>
                </div>
                
                <h3 className="text-5xl font-bold tracking-tighter leading-none mb-10">
                  Direct <br /> 
                  <span className="font-serif italic font-light opacity-30">Inquiry.</span>
                </h3>
                
                <div className="space-y-6">
                  <a href="mailto:ram@skillsda.com" className="block group/link">
                    <div className="bg-white/10 hover:bg-white text-white hover:text-[#224682] p-8 rounded-[2rem] border border-white/10 transition-all duration-500">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-bold tracking-widest uppercase opacity-50 group-hover/link:opacity-100">Primary Dispatch</span>
                        <ArrowUpRight size={18} className="group-hover/link:rotate-45 transition-transform" />
                      </div>
                      <p className="text-xl font-bold tracking-tight">ram@skillsda.com</p>
                    </div>
                  </a>
                  
                  <div className="px-8 py-5 border border-white/5 rounded-2xl flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-30">CC: Internal</span>
                    <span className="text-xs font-mono font-bold opacity-60">thiru@skillsda.com</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center opacity-30">
                <div className="text-[9px] font-mono leading-tight uppercase">
                  Log: 21.03.26_2024 <br />
                  Tier: Architect
                </div>
                <Zap size={20} />
              </div>
            </div>

            {/* SECONDARY ACTION: THE BIO-LOCK */}
            <div className="bg-[#224682]/5 border border-[#224682]/10 p-8 rounded-[2.5rem] flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <Fingerprint size={24} className="text-[#224682]" />
                  <span className="text-[10px] font-bold text-[#224682] uppercase tracking-widest">Biometric_Verified</span>
               </div>
               <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
          </div>

        </div>

        {/* SYSTEM STATUS BAR */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center px-8 text-[#224682]/20 font-mono text-[9px] tracking-[0.6em] uppercase">
          <div className="flex items-center gap-4">
             <span>Protocol: TATTVA_4.0</span>
             <span>/</span>
             <span>Region: APAC_SOUTH</span>
          </div>
          <div className="hidden md:block">
            Infrastructure: CIT_LABS_BANGALORE
          </div>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .animate-spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}