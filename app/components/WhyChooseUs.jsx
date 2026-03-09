"use client";

export default function WhyChooseSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* BLUE CONTAINER */}

        <div className="bg-gradient-to-b from-[#244a86] to-[#355d9a] rounded-3xl p-12 lg:p-16 grid lg:grid-cols-2 gap-16 text-white">

          {/* LEFT SIDE */}

          <div className="flex flex-col justify-center">

            {/* BADGE */}

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-semibold mb-6 w-fit">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              SKILLS DEVELOPMENT PROGRAM
            </div>

            {/* TITLE */}

            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Why Choose Cambrian SkillsDA
            </h2>

            {/* TEXT */}

            <p className="text-white/80 leading-relaxed mb-8">
              Industry-aligned curriculum with hands-on labs, live projects,
              expert mentorship, and flexible delivery through on-site,
              virtual, and hybrid models. Gain recognized certifications
              and career-ready capability with placement support.
            </p>

            {/* BUTTON */}

            <button className="border border-white/30 rounded-full px-6 py-3 w-fit hover:bg-white/10 transition">
              Request Program Details
            </button>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex flex-col gap-6">

            {/* CARD 1 */}

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

              <h3 className="text-xl font-semibold mb-2">
                Hands-on Labs and Simulations
              </h3>

              <p className="text-white/80 text-sm">
                IoT security, AI deployment, and cyber labs using
                TensorFlow, PyTorch, Edge AI, and more.
              </p>

            </div>

            {/* CARD 2 */}

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

              <h3 className="text-xl font-semibold mb-2">
                Live Industry Projects
              </h3>

              <p className="text-white/80 text-sm">
                Real-time projects with expert mentors to build
                portfolio-ready outcomes.
              </p>

            </div>

            {/* CARD 3 */}

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

              <h3 className="text-xl font-semibold mb-2">
                Red Team and Blue Team Training
              </h3>

              <p className="text-white/80 text-sm">
                Practical offensive and defensive strategies with
                SIEM, IDS/IPS, and SOC tooling.
              </p>

            </div>

            {/* CARD 4 */}

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

              <h3 className="text-xl font-semibold mb-2">
                Automotive and Industrial Cybersecurity
              </h3>

              <p className="text-white/80 text-sm">
                Security for ECUs, CAN bus, SCADA, and PLCs aligned
                to ISO/SAE 21434, IEC 62443, and UNECE WP.29.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}