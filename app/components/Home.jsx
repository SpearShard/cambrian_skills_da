"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";

export default function HomeHero() {

  const heroRef = useRef(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".hero-badge", {
        opacity: 0,
        y: 20,
        duration: 0.8
      });

      gsap.from(".hero-title", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.1,
        ease: "power3.out"
      });

      gsap.from(".hero-text", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        delay: 0.3
      });

      gsap.from(".hero-buttons", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.5
      });

      gsap.from(".stat-card", {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        delay: 0.6
      });

    }, heroRef);

    return () => ctx.revert();

  }, []);

  return (

    <section ref={heroRef} className="relative h-screen w-full overflow-hidden">

      {/* VIDEO BACKGROUND */}

      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="https://college.harvard.edu/sites/default/files/2024-04/Webpage%20Landing%20Cut%20%28Research%29_v1.mp4" type="video/mp4"/>
      </video>

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* GRADIENT LIGHT */}

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-black/70"></div>

      {/* CONTENT */}

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">

        {/* LEFT HERO TEXT */}

        <div className="max-w-xl text-white">

          <div className="hero-badge inline-flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-md mb-6">
            <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
            FUTURE-READY INNOVATION
          </div>

          <h1 className="hero-title text-5xl lg:text-6xl font-bold leading-tight">
            Engineering Secure and Intelligent Systems for the Next Digital Era
          </h1>

          <p className="hero-text mt-6 text-white/80 leading-relaxed">
            Cambrian SkillsDA Technologies and Consultancy Services LLP is a
            forward-thinking startup focused on advanced research,
            cybersecurity innovation, and next-generation engineering.
          </p>

          {/* Buttons */}

          <div className="hero-buttons flex gap-4 mt-8">

            <Link href='#technologies'>
            <button className="bg-blue-600 cursor-pointer hover:bg-blue-500 px-6 py-3 rounded-full transition shadow-lg">
              Explore Technologies
            </button>
            </Link>

            <button className="border border-white/30 hover:bg-white/10 px-6 py-3 rounded-full transition">
              Talk to Our Team
            </button>

          </div>

        </div>

        {/* FLOATING STATS */}

        <div className="hidden lg:flex flex-col gap-4">

          <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

            <div className="text-3xl font-bold">100+</div>
            <div className="text-sm opacity-80 mt-1">Projects</div>

          </div>

          <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

            <div className="text-3xl font-bold">50+</div>
            <div className="text-sm opacity-80 mt-1">Clients</div>

          </div>

          <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

            <div className="text-3xl font-bold">20+</div>
            <div className="text-sm opacity-80 mt-1">Experts</div>

          </div>

        </div>

      </div>

    </section>
  );
}











