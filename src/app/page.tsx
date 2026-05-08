import Hero from "@/components/sections/Hero";
import WhatIsSJV from "@/components/sections/WhatIsSJV";
import CardComposition from "@/components/sections/CardComposition";
import CardFamilies from "@/components/sections/CardFamilies";
import PowerCards from "@/components/sections/PowerCards";
import Gameplay from "@/components/sections/Gameplay";
import CardShowcase from "@/components/sections/CardShowcase";
import WhyDifferent from "@/components/sections/WhyDifferent";
import MessageSection from "@/components/sections/MessageSection";
import FooterCTA from "@/components/sections/FooterCTA";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <WhatIsSJV />
      <CardComposition />
      <CardFamilies />
      <PowerCards />
      <Gameplay />
      <CardShowcase />
      <WhyDifferent />
      <MessageSection />
      <FooterCTA />
    </div>
  );
}

