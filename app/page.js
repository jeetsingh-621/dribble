import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import ProjectGrid from '@/components/home/ProjectGrid';
import CategorySlider from '@/components/home/CategorySlider';
import BottomBanner from '@/components/layout/BottomBanner';
import Footer from '@/components/layout/Footer';

import ScrollToTop from '@/components/ui/ScrollToTop';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-[#ea4c89] selection:text-white relative">
      <Navbar />
        <Hero />
        <ProjectGrid />
        <CategorySlider />
      <Footer />
      <BottomBanner />
      <ScrollToTop />
    </main>
  );
}