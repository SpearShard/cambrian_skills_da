import Image from "next/image";
import Hero from "./components/Home"
import WCU from "./components/WhyChooseUs";
import IOTSS from "./components/IoTSimulatorSection";
import PTS from "./components/ProductTattvaSpotlight";
import Team from "./components/Team";
import Contact from "./components/Contact"

export default function Home() {
  return (
    <>
    <div>
      <Hero/>
      <WCU /> 
      <IOTSS /> 
      <PTS />
      <Team/>
      <Contact/>
    </div>
    </>
  );
}
