import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HowItWorks } from '@/components/HowItWorks';
import { FinalCTA } from '@/components/FinalCTA';

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pt-24">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="max-w-3xl mb-12">
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">How It Works</h1>
          <p className="text-xl text-zinc-400">
            Whether you're renting for a weekend or buying for a lifetime, we've made the process as simple as possible.
          </p>
        </div>
      </div>
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  );
}
