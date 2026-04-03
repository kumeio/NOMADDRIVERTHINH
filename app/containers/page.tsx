import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FeaturedVehicles } from '@/components/FeaturedVehicles';

export default function ContainersPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pt-24">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="max-w-3xl mb-12">
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Camping Containers</h1>
          <p className="text-xl text-zinc-400">
            Portable, comfortable, and easy to set up. Our camping containers are perfect for festivals, basecamps, or extra guest space.
          </p>
        </div>
      </div>
      <FeaturedVehicles />
      <Footer />
    </main>
  );
}
