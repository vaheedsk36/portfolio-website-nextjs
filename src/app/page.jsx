import Hero from "@/components/sections/Hero";
import ToolStrip from "@/components/ToolStrip";
import SelectedWork from "@/components/sections/SelectedWork";
import Randomstack from "@/components/sections/Randomstack";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ToolStrip />
      <SelectedWork />
      <Randomstack />
      <Experience />
      <About />
      <Writing />
      <Contact />
    </>
  );
}
