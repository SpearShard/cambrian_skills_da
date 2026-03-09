"use client";

export default function MissionSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
          Our Mission
        </h2>

        {/* PARAGRAPHS */}

        <p className="text-gray-600 leading-relaxed mb-4 max-w-3xl">
          At Cambrian SkillsDA Technologies and Consultancy Services LLP,
          our mission is to advance technological innovation by delivering
          cutting-edge product research, engineering solutions, and
          cybersecurity services across critical digital domains.
        </p>

        <p className="text-gray-600 leading-relaxed mb-14 max-w-3xl">
          With expertise spanning Artificial Intelligence (AI), Cybersecurity,
          Internet of Things (IoT), IoT/OT Security, Automotive Security,
          Data Privacy, Regulatory Compliance, and Space Technology, we strive
          to design and develop solutions that are aligned with global standards
          and national priorities. Our mission is to contribute to a digitally
          secure, resilient, and innovation-driven society through deep-tech
          excellence and impactful technology services.
        </p>

        {/* GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* CARD 1 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                AI & SMART SYSTEMS
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                AI & Smart Systems
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Building scalable intelligent platforms using artificial
                intelligence and ML.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                CYBERSECURITY EXCELLENCE
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                Cybersecurity Excellence
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Delivering advanced protection, penetration testing,
                and cyber resilience.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                IOT & OT INTEGRATION
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                IoT & OT Integration
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Designing secure, connected ecosystems for devices
                and infrastructure.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

          {/* CARD 4 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                AUTOMOTIVE SECURITY
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                Automotive Security
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Developing secure platforms for automotive
                software and embedded systems.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

          {/* CARD 5 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                DATA PRIVACY & TRUST
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                Data Privacy & Trust
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Ensuring compliance and privacy by design in all
                technological frameworks.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

          {/* CARD 6 */}

          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
              className="w-full h-44 object-cover"
            />

            <div className="p-6">

              <p className="text-xs font-semibold text-gray-500 mb-1">
                SPACE-TECH R&D
              </p>

              <h3 className="font-semibold text-[#1a3d6d] mb-2">
                Space-Tech R&D
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                Innovating in space-based systems for
                communication and telemetry.
              </p>

              <button className="text-[#1a3d6d] text-sm font-semibold">
                Learn More
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}