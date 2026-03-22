import Image from "next/image";
import Hero from "./components/Home"
import Tech from "./components/technology"
import Team from "./components/Team";
import Contact from "./components/Contact"

export default function Home() {
  return (
    <>
    <div>
      <Hero/>
      <Tech/>
      <Team/>
      <Contact/>
    </div>
    </>
  );
}
