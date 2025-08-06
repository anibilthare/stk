import HeroSection from "@/components/hero";
import UtilitySwiper from "@/components/utilitySwiper";
import EcoSwiper from "@/components/ecosystem";

export default function Home() {
  return (
    <div className="pt-[45px]">
      <HeroSection />
      <UtilitySwiper />
      <EcoSwiper />
    </div>
  );
}
