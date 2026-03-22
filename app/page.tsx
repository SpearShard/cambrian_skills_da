import Image from "next/image";
import Hero from "./components/Home"
import About from "./components/About"
import Tech from "./components/technology"
import Team from "./components/Team";
import Contact from "./components/Contact"

export default function Home() {
  return (
    <>
    <div>
      <Hero/>
      <About/>
      <Tech/>
      <Team/>
      <Contact/>
    </div>
    </>
  );
}
