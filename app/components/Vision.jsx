"use client";

import { Cpu, Handshake, Lightbulb, Globe } from "lucide-react";

export default function VisionSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
          Our Vision
        </h2>

        {/* DESCRIPTION */}

        <p className="text-gray-600 max-w-2xl mb-14 leading-relaxed">
          We envision Cambrian SkillsDA as a global leader in product innovation
          and technology services—driving secure, intelligent solutions for the
          digital age.
        </p>

        {/* CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD 1 */}

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Cpu size={22} className="text-[#1a3d6d]" />
            </div>

            <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
              Next-Gen Tech
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Lead the development of next-generation solutions in AI,
              IoT Security, Space-Tech, and Cybersecurity.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Handshake size={22} className="text-[#1a3d6d]" />
            </div>

            <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
              Trusted Partner
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Be recognized as a trusted partner in deep-tech research
              and high-impact product development.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Lightbulb size={22} className="text-[#1a3d6d]" />
            </div>

            <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
              Innovation Culture
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Foster a culture of continuous innovation, agility,
              and excellence.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Globe size={22} className="text-[#1a3d6d]" />
            </div>

            <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
              Global Impact
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Deliver solutions that create positive change on
              a global scale.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}