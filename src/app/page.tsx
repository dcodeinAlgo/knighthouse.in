import { Atmosphere } from "@/components/home/Atmosphere";
import { Drinks } from "@/components/home/Drinks";
import { Experience } from "@/components/home/Experience";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Speak } from "@/components/home/Speak";
import { TheArmour } from "@/components/home/TheArmour";
import { TheFeast } from "@/components/home/TheFeast";
import { TheHouse } from "@/components/home/TheHouse";
import { Visit } from "@/components/home/Visit";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <TheHouse />
      <Experience />
      <TheArmour />
      <TheFeast />
      <Drinks />
      <Atmosphere />
      <Gallery />
      <Visit />
      <Speak />
    </main>
  );
}
