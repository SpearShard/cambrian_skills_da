"use client";

import {
  Bot,
  Shield,
  Cpu,
  Eye,
  Rocket,
  Radio,
  Lock
} from "lucide-react";

export default function WhoWeAreSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
          Who We Are
        </h2>

        {/* DESCRIPTION */}

        <p className="max-w-3xl text-gray-600 leading-relaxed mb-14">
          Cambrian SkillsDA Technologies and Consultancy Services LLP is a forward-thinking,
          innovation-driven startup focused on advanced product research, technology development,
          and end-to-end engineering services. We are dedicated to solving complex technological
          challenges and delivering impactful, future-ready solutions across critical sectors.
          At Cambrian SkillsDA, we bring together a multidisciplinary team of experienced
          professionals, technologists, and domain experts who specialize in creating
          high-performance systems and platforms that drive innovation, security,
          and operational excellence.
        </p>

        {/* GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD 1 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Bot size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              AI & Machine Learning
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Development of intelligent systems, predictive analytics engines,
              and custom automation solutions tailored to dynamic operational needs.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Shield size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Cybersecurity & IoT/OT Security:
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Comprehensive security architecture design, vulnerability assessment,
              threat detection, penetration testing, and resilience planning for both
              digital and physical infrastructure.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Cpu size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Internet of Things (IoT) & IoT Simulators
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Creation of connected platforms and simulation tools for smart devices,
              industrial automation, and edge computing environments.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Eye size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Computer Vision
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Development of vision-based applications for robotics, intelligent
              surveillance, automated inspection, and visual recognition systems.
            </p>

          </div>

        </div>

        {/* SECOND ROW */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

          {/* CARD 5 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Rocket size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Space Technology
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Research and development in satellite communication systems,
              telemetry solutions, and embedded technologies for aerospace applications.
            </p>

          </div>

          {/* CARD 6 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Radio size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Security Operations Center (SOC)
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Design and deployment of enterprise-grade SOC solutions with integrated
              threat monitoring, incident response, and workflow automation.
            </p>

          </div>

          {/* CARD 7 */}

          <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

            <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
              <Lock size={20} className="text-[#1a3d6d]" />
            </div>

            <h3 className="font-semibold text-[#1a3d6d] mb-2">
              Compliance & Security
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Implementation of regulatory-compliant systems, secure automotive
              platforms, and data governance strategies for robust cybersecurity
              and digital trust.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}