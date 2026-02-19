import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BestSellers from '@/components/BestSellers';
import Collections from '@/components/Collections';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BestSellers />
      <Collections />
      <Reviews />
      <Footer />
    </>
  );
}
