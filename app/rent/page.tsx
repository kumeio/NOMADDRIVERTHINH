import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FeaturedVehicles } from '@/components/FeaturedVehicles';

export default function RentPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pt-24">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="max-w-3xl mb-12">
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Rent a Vehicle</h1>
          <p className="text-xl text-zinc-400">
            Choose from our fleet of premium camper vans and hit the road. Flexible dates, fully equipped, ready for adventure.
          </p>
        </div>
      </div>
      <FeaturedVehicles />
      <Footer />
    </main>
  );
}
