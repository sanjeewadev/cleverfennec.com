import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Industries } from "@/components/home/industries";
import { Studio } from "@/components/home/studio";
import { Approach } from "@/components/home/approach";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="container">
        <Hero />
        <SelectedWork />
        <Services />
        <Industries />
      </div>
      <Studio />
      <div className="container">
        <Approach />
      </div>
      <Contact />
    </main>
  );
}
