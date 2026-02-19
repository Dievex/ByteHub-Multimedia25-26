import { Hero } from "../components/home/Hero";
import { NewsGrid } from "../components/news/NewsGrid";
import { MapSection } from "../components/home/MapSection";

export function Home() {
  return (
    <>
      <Hero />
      <MapSection />
      <NewsGrid />
    </>
  );
}
