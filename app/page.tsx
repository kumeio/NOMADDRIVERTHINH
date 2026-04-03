import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustSignals } from '@/components/TrustSignals';
import { FeaturedVehicles } from '@/components/FeaturedVehicles';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { HowItWorks } from '@/components/HowItWorks';
import { Lifestyle } from '@/components/Lifestyle';
import { Testimonials } from '@/components/Testimonials';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />
      <TrustSignals />
      <FeaturedVehicles />
      <WhyChooseUs />
      <HowItWorks />
      <Lifestyle />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
