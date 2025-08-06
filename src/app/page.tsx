import HeroSection from "@/components/hero";
import UtilitySwiper from "@/components/utilitySwiper";
import EcoSwiper from "@/components/ecosystem";
import NewsSlider from "@/components/news";

export default function Home() {
  return (
    <div className="pt-[45px]">
      <HeroSection />
      <UtilitySwiper />
      <EcoSwiper />
      <NewsSlider />
    </div>
  );
}
