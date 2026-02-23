import { Hero } from "../components/home/Hero";
import { NewsGrid } from "../components/news/NewsGrid";
import { MapSection } from "../components/home/MapSection";
import { MultimediaSection } from "../components/home/MultimediaSection";

export function Home() {
  return (
    <>
      <Hero />
      <MapSection />
      <NewsGrid limit={3} />
      <MultimediaSection />
    </>
  );
}
