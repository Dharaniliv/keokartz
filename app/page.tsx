import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhoWeAre from "@/components/home/WhoWeAre";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Hero />
        <WhoWeAre />

      <WhyChooseUs />
      <HowItWorks/>
    </main>
  );
}