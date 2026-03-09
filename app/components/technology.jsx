"use client";

import { Brain, Shield, Network, Rocket } from "lucide-react";
import Wwa from "./WhoWeAre";
import Vision from "./Vision"
import Mission from "./Mission"
import Rnd from "./ResearchDev"
import WCU from "./WhyChooseUs"
import IOTSS from "./IoTSimulatorSection"
import PTS from "./ProductTattvaSpotlight"

export default function CoreTechnologies() {
  return (
    <>
    <section id='technologies' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
          Our Core Technologies
        </h2>

        <p className="text-gray-500 mb-14 text-lg">
          Innovative solutions powering the digital future
        </p>

        {/* CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD 1 */}

          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Brain className="text-[#1a3d6d]" size={22} />
            </div>

            <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
              Artificial Intelligence & Machine Learning
            </h3>

            <p className="text-gray-500 mb-5 leading-relaxed">
              Developing intelligent systems with deep learning, computer vision,
              and predictive analytics to transform businesses.
            </p>

            <ul className="space-y-2 text-gray-600 mb-6 text-sm">
              <li>• Computer Vision Solutions</li>
              <li>• Natural Language Processing</li>
              <li>• Predictive Maintenance</li>
              <li>• Anomaly Detection Systems</li>
            </ul>

            <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
              Explore AI Solutions
            </button>

            <p className="text-gray-500 text-sm mt-4">
              AI Visualization
            </p>

          </div>

          {/* CARD 2 */}

          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Shield className="text-[#1a3d6d]" size={22} />
            </div>

            <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
              Advanced Cybersecurity
            </h3>

            <p className="text-gray-500 mb-5 leading-relaxed">
              Comprehensive protection against evolving threats with cutting-edge
              security frameworks and protocols.
            </p>

            <ul className="space-y-2 text-gray-600 mb-6 text-sm">
              <li>• Threat Intelligence</li>
              <li>• Penetration Testing</li>
              <li>• Zero Trust Architecture</li>
              <li>• Incident Response</li>
            </ul>

            <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
              Explore Security Solutions
            </button>

            <p className="text-gray-500 text-sm mt-4">
              Cybersecurity Visualization
            </p>

          </div>

          {/* CARD 3 */}

          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Network className="text-[#1a3d6d]" size={22} />
            </div>

            <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
              Internet of Things
            </h3>

            <p className="text-gray-500 mb-5 leading-relaxed">
              Connecting devices and systems to create smart, efficient,
              and automated environments.
            </p>

            <ul className="space-y-2 text-gray-600 mb-6 text-sm">
              <li>• Industrial IoT Solutions</li>
              <li>• Smart City Infrastructure</li>
              <li>• Edge Computing</li>
              <li>• Device Management</li>
            </ul>

            <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
              Explore IoT Solutions
            </button>

            <p className="text-gray-500 text-sm mt-4">
              IoT Visualization
            </p>

          </div>

          {/* CARD 4 */}

          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
              <Rocket className="text-[#1a3d6d]" size={22} />
            </div>

            <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
              Space Technology
            </h3>

            <p className="text-gray-500 mb-5 leading-relaxed">
              Innovative solutions for satellite communications, space
              analytics, and orbital systems.
            </p>

            <ul className="space-y-2 text-gray-600 mb-6 text-sm">
              <li>• Satellite Telemetry</li>
              <li>• GNSS Solutions</li>
              <li>• Space Cybersecurity</li>
              <li>• Cubesat Technology</li>
            </ul>

            <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
              Explore Space Tech
            </button>

            <p className="text-gray-500 text-sm mt-4">
              Space Tech Visualization
            </p>

          </div>

        </div>

        {/* CATEGORY PILLS */}

        <div className="flex gap-4 mt-10">

          <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
            AI/ML
          </span>

          <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
            Security
          </span>

          <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
            IoT
          </span>

          <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
            Space Tech
          </span>

        </div>

      </div>
    </section>
    <Wwa/>
    <Vision/>
    <Mission/>
    <Rnd/>
    <WCU/>
    <IOTSS/>
    <PTS/>
    </>
  );
}











// "use client";

// import { Brain, Shield, Network, Rocket } from "lucide-react";
// import Wwa from "./WhoWeAre";
// import Vision from "./Vision";
// import Mission from "./Mission";
// import Rnd from "./ResearchDev";
// import WCU from "./WhyChooseUs";
// import IOTSS from "./IoTSimulatorSection";
// import PTS from "./ProductTattvaSpotlight";

// export default function CoreTechnologies() {

// return (
// <>

// ```
// <section id="technologies" className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//   <div className="max-w-7xl mx-auto">

//     {/* HEADER */}

//     <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//       Our Core Technologies
//     </h2>

//     <p className="text-gray-500 mb-14 text-lg">
//       Innovative solutions powering the digital future
//     </p>


//     {/* ASYMMETRIC GRID */}

//     <div className="grid grid-cols-12 gap-8">


//       {/* AI / ML (Large) */}

//       <div className="col-span-12 lg:col-span-7 bg-white rounded-3xl p-10 border border-gray-200 shadow-sm">

//         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//           <Brain className="text-[#1a3d6d]" size={22}/>
//         </div>

//         <h3 className="text-2xl font-semibold text-[#1a3d6d] mb-3">
//           Artificial Intelligence & Machine Learning
//         </h3>

//         <p className="text-gray-500 mb-5 leading-relaxed max-w-lg">
//           Developing intelligent systems with deep learning, computer vision,
//           and predictive analytics to transform businesses.
//         </p>

//         <ul className="grid grid-cols-2 gap-y-2 text-gray-600 mb-6 text-sm">
//           <li>• Computer Vision Solutions</li>
//           <li>• Natural Language Processing</li>
//           <li>• Predictive Maintenance</li>
//           <li>• Anomaly Detection Systems</li>
//         </ul>

//         <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition">
//           Explore AI Solutions
//         </button>

//         <p className="text-gray-500 text-sm mt-4">
//           AI Visualization
//         </p>

//       </div>


//       {/* Cybersecurity */}

//       <div className="col-span-12 lg:col-span-5 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//           <Shield className="text-[#1a3d6d]" size={22}/>
//         </div>

//         <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//           Advanced Cybersecurity
//         </h3>

//         <p className="text-gray-500 mb-5 leading-relaxed">
//           Comprehensive protection against evolving threats with cutting-edge
//           security frameworks and protocols.
//         </p>

//         <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//           <li>• Threat Intelligence</li>
//           <li>• Penetration Testing</li>
//           <li>• Zero Trust Architecture</li>
//           <li>• Incident Response</li>
//         </ul>

//         <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition">
//           Explore Security Solutions
//         </button>

//         <p className="text-gray-500 text-sm mt-4">
//           Cybersecurity Visualization
//         </p>

//       </div>


//       {/* IoT */}

//       <div className="col-span-12 lg:col-span-5 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//           <Network className="text-[#1a3d6d]" size={22}/>
//         </div>

//         <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//           Internet of Things
//         </h3>

//         <p className="text-gray-500 mb-5 leading-relaxed">
//           Connecting devices and systems to create smart, efficient,
//           and automated environments.
//         </p>

//         <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//           <li>• Industrial IoT Solutions</li>
//           <li>• Smart City Infrastructure</li>
//           <li>• Edge Computing</li>
//           <li>• Device Management</li>
//         </ul>

//         <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition">
//           Explore IoT Solutions
//         </button>

//         <p className="text-gray-500 text-sm mt-4">
//           IoT Visualization
//         </p>

//       </div>


//       {/* Space Tech (Large) */}

//       <div className="col-span-12 lg:col-span-7 bg-white rounded-3xl p-10 border border-gray-200 shadow-sm">

//         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//           <Rocket className="text-[#1a3d6d]" size={22}/>
//         </div>

//         <h3 className="text-2xl font-semibold text-[#1a3d6d] mb-3">
//           Space Technology
//         </h3>

//         <p className="text-gray-500 mb-5 leading-relaxed max-w-lg">
//           Innovative solutions for satellite communications, space
//           analytics, and orbital systems.
//         </p>

//         <ul className="grid grid-cols-2 gap-y-2 text-gray-600 mb-6 text-sm">
//           <li>• Satellite Telemetry</li>
//           <li>• GNSS Solutions</li>
//           <li>• Space Cybersecurity</li>
//           <li>• Cubesat Technology</li>
//         </ul>

//         <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50 transition">
//           Explore Space Tech
//         </button>

//         <p className="text-gray-500 text-sm mt-4">
//           Space Tech Visualization
//         </p>

//       </div>

//     </div>


//     {/* CATEGORY PILLS */}

//     <div className="flex gap-4 mt-10">

//       <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//         AI/ML
//       </span>

//       <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//         Security
//       </span>

//       <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//         IoT
//       </span>

//       <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//         Space Tech
//       </span>

//     </div>

//   </div>

// </section>


// <Wwa/>
// <Vision/>
// <Mission/>
// <Rnd/>
// <WCU/>
// <IOTSS/>
// <PTS/>

// </>


// );
// }



