// "use client";

// import Link from "next/link";
// import { Award, BookOpen, Users, Briefcase } from "lucide-react";

// export default function AntonyProfile() {
//   return (
//     <section className="py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-5xl mx-auto">

//         {/* Back */}

//         <Link
//           href="/#team"
//           className="text-sm text-[#1a3d6d] mb-6 inline-block"
//         >
//           ← Back to Team
//         </Link>

//         {/* Header */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

//           <img
//             src="https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png"
//             className="w-28 h-28 rounded-xl object-cover"
//           />

//           <div>

//             <h1 className="text-2xl font-bold text-[#1a3d6d]">
//               Dr. Antony Louis Piriyakumar Douglas
//             </h1>

//             <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
//               Prof. Dean R&D, Specialized in AI/ML
//             </p>

//             <p className="text-gray-600 text-sm">
//               Distinguished academic and researcher in Electronics and
//               Communication Engineering with 20+ years of experience. He
//               specializes in VLSI design and embedded systems with a strong
//               record in innovation, quality education, and industry
//               collaboration.
//             </p>

//           </div>

//         </div>

//         {/* Academic Distinctions */}

//         <h2 className="text-xl font-bold mt-12 mb-4 text-[#1a3d6d]">
//           Academic and Professional Distinctions
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex gap-2 items-center">
//               <Award size={16}/> Awards and Honors
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>First rank in Karnataka State Government Cash Prize (1992).</li>
//               <li>
//                 Best Project Award from Institution of Engineers (India),
//                 Karnataka Chapter.
//               </li>
//               <li>University Gold Medalist.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex gap-2 items-center">
//               <Briefcase size={16}/> Leadership Roles
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>IEEE Student Branch Counselor (2005–2008).</li>
//               <li>Professor and Dean R&D at Cambridge Institute of Technology.</li>
//               <li>Active member of IEEE, ISTE, and IEI.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Research */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Research and Publications
//         </h2>

//         <div className="grid md:grid-cols-3 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Doctoral Research</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Ph.D. in VLSI Testing.</li>
//               <li>Supervised by Dr. H. Muralidhar.</li>
//               <li>
//                 Contributed to fault modeling and reliability analysis.
//               </li>
//               <li>Advanced digital circuit testing.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Publications</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Multiple SCOPUS indexed research papers.</li>
//               <li>Focus on VLSI design and testing.</li>
//               <li>Published in leading conferences.</li>
//               <li>Conference publications in reputed venues.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Student Guidance</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Guided B.E., M.Tech, and Ph.D. dissertations.</li>
//               <li>Currently supervising Ph.D. scholars.</li>
//               <li>
//                 Research areas include VLSI and embedded systems.
//               </li>
//             </ul>

//           </div>

//         </div>

//         {/* Institutional Contributions */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Institutional Contributions
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Accreditation and Development</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Played role in NBA accreditation activities.</li>
//               <li>Prepared SAR and coordinated assessments.</li>
//               <li>Active in outcome-based education frameworks.</li>
//               <li>
//                 Established Center for VLSI and Embedded System Design.
//               </li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Lab Infrastructure</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Facilitated procurement of state-of-the-art equipment.</li>
//               <li>Deployed advanced lab infrastructure.</li>
//               <li>Strengthened industry-academia collaborations.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Conferences */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Conference and Workshop Leadership
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Event Organization</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Convened national and international conferences.</li>
//               <li>Organized FDPs and workshops on VLSI and AI.</li>
//               <li>Promoted academic-industry interaction.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Expert Lectures</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Delivered expert lectures nationwide.</li>
//               <li>Topics include digital design and VLSI testing.</li>
//               <li>FPGA programming and embedded systems.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Professional Engagement */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Professional Engagement
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Reviewer Roles</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Reviewer for reputed journals.</li>
//               <li>Conference paper reviewer.</li>
//               <li>Domain focus: VLSI design and testing.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Industry Interaction</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Consultancy in low-power digital design.</li>
//               <li>Test pattern generation for industries.</li>
//               <li>Facilitated MoUs for joint research.</li>
//               <li>Industry-led training programs.</li>
//             </ul>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }
















"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Award, BookOpen, Users, Briefcase, ChevronRight, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AntonyProfile() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.from(".profile-header", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
      });

      // Staggered reveal for grid cards
      gsap.from(".data-card", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".data-grid",
          start: "top 85%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-16 bg-[#f8fafc] font-sans min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP NAVIGATION */}
        <div className="mb-12 overflow-hidden">
          <Link
            href="/#team"
            className="group flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-blue-600"
          >
            <span className="w-8 h-[1px] bg-blue-600 group-hover:w-12 transition-all" />
            Return_to_Collective
          </Link>
        </div>

        {/* EXECUTIVE HEADER: ASYMMETRIC GRID */}
        <div className="profile-header grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-10 lg:p-16 rounded-[2rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] border border-white relative overflow-hidden mb-20">
          {/* Subtle Background ID */}
          <div className="absolute top-10 right-10 font-mono text-[10px] text-zinc-200 uppercase tracking-widest select-none">
            ID: AD_DOUGLAS_01
          </div>

          <div className="lg:col-span-4">
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-50 rounded-[2.5rem] scale-95 group-hover:scale-100 transition-transform duration-700" />
              <img
                src="https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png"
                className="relative w-full aspect-square rounded-[2rem] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl"
                alt="Dr. Antony Louis"
              />
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-center">
            <span className="font-mono text-[10px] text-blue-600 font-bold uppercase tracking-[0.4em] mb-4 block">Executive_Faculty</span>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#112d4e] tracking-tighter leading-none mb-6">
              Dr. Antony Louis <br/> <span className="italic font-serif font-light text-zinc-400 text-3xl lg:text-5xl">Piriyakumar Douglas</span>
            </h1>
            <div className="flex flex-wrap gap-4 mb-8">
              {["Prof. Dean R&D", "AI/ML Specialist", "VLSI Expert"].map((tag, i) => (
                <span key={i} className="px-4 py-1.5 rounded-full border border-zinc-100 text-[10px] font-mono uppercase tracking-widest text-zinc-500 bg-zinc-50">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl">
              Distinguished academic and researcher with 20+ years of tenure. Orchestrating the intersection of <span className="text-zinc-900 font-medium">VLSI design</span> and <span className="text-zinc-900 font-medium">embedded ecosystems</span> within global industry frameworks.
            </p>
          </div>
        </div>

        {/* DATA GRID: ARCHITECTURAL LAYOUT */}
        <div className="data-grid grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* MAIN COLUMN (LEFT) */}
          <div className="md:col-span-8 space-y-8">
            
            {/* Research Block */}
            <div className="data-card bg-white p-10 rounded-[2rem] border border-zinc-100">
               <div className="flex justify-between items-start mb-10">
                  <h3 className="text-2xl font-bold tracking-tight text-[#112d4e]">Research & Intelligence</h3>
                  <Zap className="text-blue-600" size={20} />
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-blue-600 mb-4">Doctoral Focus</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed italic font-serif">"Ph.D. in VLSI Testing: Contributing to advanced fault modeling and reliability analysis in digital circuitry."</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-blue-600 mb-4">Publications</h4>
                    <ul className="space-y-3">
                      {["SCOPUS Indexed Papers", "VLSI Design Frontiers", "Conference Leadership"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs font-medium text-zinc-700">
                          <ChevronRight size={12} className="text-blue-600" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
               </div>
            </div>

            {/* Awards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="data-card bg-[#112d4e] text-white p-10 rounded-[2rem]">
                  <Award className="mb-6 opacity-50" size={32} />
                  <h3 className="text-xl font-bold mb-6 tracking-tight">Academic Honors</h3>
                  <ul className="text-xs space-y-4 opacity-70 font-light">
                    <li>• University Gold Medalist</li>
                    <li>• Karnataka State Cash Prize (1992)</li>
                    <li>• IEI Best Project Award</li>
                  </ul>
               </div>
               <div className="data-card bg-white p-10 rounded-[2rem] border border-zinc-100">
                  <Briefcase className="mb-6 text-blue-600" size={32} />
                  <h3 className="text-xl font-bold mb-6 tracking-tight text-[#112d4e]">Leadership</h3>
                  <ul className="text-xs space-y-4 text-zinc-500">
                    <li>• IEEE Branch Counselor</li>
                    <li>• Dean R&D CIT</li>
                    <li>• Member: ISTE & IEI</li>
                  </ul>
               </div>
            </div>
          </div>

          {/* SIDE COLUMN (RIGHT) */}
          <div className="md:col-span-4 space-y-8">
             <div className="data-card bg-blue-600 p-10 rounded-[2rem] text-white">
                <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] mb-12 opacity-60">Engagement_Metrics</h3>
                <div className="space-y-10">
                   <div>
                     <span className="text-4xl font-bold tracking-tighter">20+</span>
                     <p className="text-[10px] font-mono uppercase tracking-widest opacity-60 mt-1">Years of Tenure</p>
                   </div>
                   <div>
                     <span className="text-4xl font-bold tracking-tighter">12+</span>
                     <p className="text-[10px] font-mono uppercase tracking-widest opacity-60 mt-1">Ph.D. Scholars</p>
                   </div>
                   <div className="pt-6 border-t border-white/10">
                      <p className="text-[11px] leading-relaxed opacity-80">
                        Expertize in FPGA programming and industrial low-power digital design.
                      </p>
                   </div>
                </div>
             </div>

             <div className="data-card bg-white p-10 rounded-[2rem] border border-zinc-100">
                <h3 className="font-bold text-[#112d4e] mb-6">Accreditation</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">Coordinating NBA assessments and outcome-based frameworks for institutional excellence.</p>
                <div className="w-full h-px bg-zinc-100" />
                <button className="mt-6 text-[9px] font-mono font-bold uppercase text-blue-600 hover:tracking-[0.2em] transition-all">
                  Request Portfolio
                </button>
             </div>
          </div>

        </div>

        {/* FOOTER QUOTE */}
        <div className="mt-20 text-center">
           <p className="font-serif italic text-2xl text-zinc-300">"Strengthening the bridge between academia and industrial mastery."</p>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=Newsreader:ital,wght@1,200..400&family=Geist+Mono:wght@700&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}