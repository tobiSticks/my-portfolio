import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Tools from "./components/Tools";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Work />
        <Tools />
        <Experience />
        <Contact />
      </main>
      <Analytics />
    </MotionConfig>
  );
}
