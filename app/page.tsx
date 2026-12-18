import Effects from "@/components/Effects";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Contact, Experience, Marquee, Toolkit, WebTalker, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Effects />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <WebTalker />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
    </>
  );
}
