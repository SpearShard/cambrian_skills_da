"use client";

const researchCards = [
  {
    category: "AI & ML",
    title: "Artificial Intelligence & Machine Learning",
    desc: "Custom AI for analytics, anomaly detection, and automation. Focus on explainable, edge, and federated AI for secure, privacy-centric systems.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    areas: [
      "Computer Vision",
      "Natural Language Processing",
      "Predictive Analytics"
    ]
  },
  {
    category: "CYBERSECURITY",
    title: "Cybersecurity & Threat Intelligence",
    desc: "AI-powered threat detection, APT research, Red/Blue Team strategies, and zero-day defense.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    areas: [
      "Network Security",
      "Cloud Security",
      "Threat Intelligence"
    ]
  },
  {
    category: "IOT SECURITY",
    title: "IoT & OT Security",
    desc: "Security for industrial IoT using threat modeling and simulation. AI-driven monitoring for SCADA, PLCs, and critical OT systems.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    areas: [
      "Industrial IoT",
      "Edge Computing",
      "Device Security"
    ]
  },
  {
    category: "SPACE TECH",
    title: "Space Technology",
    desc: "R&D in CubeSat, CanSat, telemetry, and space communications. Focus on GNSS accuracy, satellite analytics, and space cyber resilience.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    areas: [
      "Satellite Communications",
      "Space Cybersecurity",
      "Telemetry Systems"
    ]
  },
  {
    category: "AUTOMOTIVE SECURITY",
    title: "Automotive Security",
    desc: "Research on secure V2X communication, ECU firmware integrity, and OTA update protection.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    areas: [
      "Connected Vehicles",
      "Autonomous Systems",
      "V2X Security"
    ]
  },
  {
    category: "BLOCKCHAIN",
    title: "Blockchain Technology",
    desc: "Secure smart contracts and decentralized systems. Focus on scalability, data integrity, and enterprise trust frameworks.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0",
    areas: [
      "Smart Contracts",
      "Decentralized Identity",
      "Enterprise Blockchain"
    ]
  },
  {
    category: "DIGITAL TWIN",
    title: "Digital Twin Technology",
    desc: "Virtual replicas of physical systems for simulation, monitoring, and predictive maintenance.",
    image: "https://images.unsplash.com/photo-1677442135722-5f2a0db2e8cc",
    areas: [
      "Industrial Simulation",
      "Predictive Maintenance",
      "System Optimization"
    ]
  },
  {
    category: "DIGITAL FORENSICS",
    title: "Digital Forensics",
    desc: "Evidence analysis, cloud/mobile forensics, blockchain tracing, and anti-forensic R&D.",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
    areas: []
  }
];

export default function ResearchDevelopmentSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
          Research and Development
        </h2>

        {/* DESCRIPTION */}

        <p className="max-w-3xl text-gray-600 leading-relaxed mb-14">
          At Cambrian SkillsDA, Research & Development is the cornerstone of our
          innovation strategy—powering advanced technology solutions through
          scientific inquiry, deep-tech exploration, and product-oriented
          development. Our R&D is focused on creating secure, intelligent, and
          scalable solutions that address the challenges of an increasingly
          digital and connected world. We combine rigorous research practices
          with hands-on experimentation to deliver technologies that are
          industry-relevant, future-ready, and globally applicable.
        </p>

        {/* GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {researchCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
            >

              {/* IMAGE */}

              <img
                src={card.image}
                className="w-full h-40 object-cover"
              />

              <div className="p-6">

                {/* CATEGORY */}

                <p className="text-xs font-semibold text-gray-500 mb-1">
                  {card.category}
                </p>

                {/* TITLE */}

                <h3 className="font-semibold text-[#1a3d6d] mb-2">
                  {card.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="text-gray-600 text-sm mb-4">
                  {card.desc}
                </p>

                {/* KEY AREAS */}

                {card.areas.length > 0 && (
                  <>
                    <p className="text-xs font-semibold text-[#1a3d6d] mb-2">
                      KEY FOCUS AREAS
                    </p>

                    <ul className="space-y-1 text-sm text-gray-600">
                      {card.areas.map((area, i) => (
                        <li key={i}>• {area}</li>
                      ))}
                    </ul>
                  </>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}