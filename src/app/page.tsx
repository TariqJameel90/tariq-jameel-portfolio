import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { ContactCta } from "@/components/sections/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <ContactCta />
    </>
  );
}
