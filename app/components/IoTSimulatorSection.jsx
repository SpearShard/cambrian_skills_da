"use client";

import { Car, Lightbulb, Zap, Shield } from "lucide-react";

export default function IoTSimulatorSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* BADGE */}

        <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          INNOVATION LABS AND SIMULATION PRODUCT
        </div>

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
          IoT Smart City Simulator
        </h2>

        {/* SUBTITLE */}

        <p className="text-gray-600 mb-12 max-w-2xl">
          A powerful interactive platform for scenario-based smart city learning,
          experimentation, and cybersecurity testing.
        </p>

        {/* TOP GRID */}

        <div className="grid lg:grid-cols-2 gap-8 mb-10">

          {/* LEFT IMAGE CARD */}

          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0b2a5b] to-[#0f3c7a] p-6 text-white">

            <div className="text-center mb-6">

              <p className="text-sm opacity-80">
                Innovation Labs & Simulation Product
              </p>

              <h3 className="text-xl font-semibold">
                IoT Smart City Simulator
              </h3>

              <p className="text-xs opacity-80 mt-2">
                Our IoT Smart City Simulator is a powerful interactive platform
                designed to replicate hands-on learning and experimentation in
                IoT architecture, device communication, and cybersecurity.
              </p>

            </div>

            {/* IMAGE */}

            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
              className="rounded-xl"
            />

          </div>

          {/* RIGHT TEXT CARD */}

          <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col justify-between">

            <p className="text-gray-600 leading-relaxed mb-6">
              Our IoT Smart City Simulator replicates real-world smart city
              environments and enables practical experimentation in IoT
              architecture, device communication, and cyber defense. It supports
              traffic systems, smart lighting, energy grids, and intrusion
              response workflows to bridge conceptual learning with
              deployment-ready outcomes.
            </p>

            <button className="bg-[#244a86] text-white px-6 py-3 rounded-full w-fit">
              Request Demo
            </button>

          </div>

        </div>

        {/* FEATURE CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD 1 */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Car size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Traffic Systems
            </h3>

            <p className="text-gray-600 text-sm">
              Simulate traffic flows and congestion control using virtual
              traffic signal networks to improve mobility and safety.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Smart Lighting
            </h3>

            <p className="text-gray-600 text-sm">
              Automate lighting control with motion and environmental sensors
              for urban energy efficiency.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Zap size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Energy Grids
            </h3>

            <p className="text-gray-600 text-sm">
              Manage distributed energy resources with real-time monitoring and
              intelligent optimization.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <div className="w-11 h-11 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <Shield size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Intrusion Detection
            </h3>

            <p className="text-gray-600 text-sm">
              Test smart-city cyber defenses with breach simulations, IDS
              behavior, and response playbooks.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}