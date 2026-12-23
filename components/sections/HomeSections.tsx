import { Intro } from "./Intro";
import { Solutions } from "./Solutions";
import { TechSheet } from "./TechSheet";
import { Projects } from "./Projects";
import { Approach } from "./Approach";
import { Process } from "./Process";
import { About } from "./About";
import { FinalCta } from "./FinalCta";
import { Contact } from "./Contact";

/** Tudo o que vem depois da abertura na página inicial. */
export function HomeSections() {
  return (
    <>
      <Intro />
      <Solutions />
      <TechSheet />
      <Projects />
      <Approach />
      <Process />
      <About />
      <FinalCta />
      <Contact />
    </>
  );
}
