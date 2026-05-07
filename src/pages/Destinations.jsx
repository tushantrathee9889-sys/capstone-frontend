import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';

export default function Destinations() {
  return (
    <div className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-4">Our Destinations</h1>
        <p className="text-center text-gray-600 text-lg mb-12">
          Explore amazing places across India and the world
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map(dest => (
            <DestinationCard key={dest.id} dest={dest} />
          ))}
        </div>
      </div>
    </div>
  );
}