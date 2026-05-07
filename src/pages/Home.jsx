import { useNavigate, Link } from 'react-router-dom';
import Hero from '../components/Hero';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import Testimonials from '../components/Testimonials';
import { destinations } from '../data/destinations';

const packages = [
  {
    id: 1,
    title: "Kerala Backwaters",
    location: "Alleppey, Kerala",
    image: "https://www.tripsavvy.com/thmb/UoylMLyzOBPdDp34ForEiJd9m3s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-522478216-5ab12c4e3de4230036949cee.jpg",
    price: "₹18,999",
    duration: "7 Days 6 Nights",
    people: "2-10 People",
    rating: 4.9,
    description: "Experience houseboat stays, Ayurvedic spa, and lush greenery."
  },
  {
    id: 2,
    title: "Ladakh Adventure",
    location: "Leh, Ladakh",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiY-NpPEdO9EBzV2kyLC2aFk5TlascJNw7kQ&s",
    price: "₹28,999",
    duration: "8 Days 7 Nights",
    people: "4-12 People",
    rating: 4.8,
    description: "Bike trips, high altitude lakes and monasteries."
  }
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Hero />

      {/* Popular Destinations */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-bold">Popular Destinations</h2>
            <p className="text-gray-600 mt-2">Handpicked places loved by travelers</p>
          </div>
          <Link to="/destinations" className="text-emerald-600 hover:underline font-medium">
            View All →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map(dest => (
            <DestinationCard key={dest.id} dest={dest} />
          ))}
        </div>
      </div>

      {/* Featured Packages */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Featured Travel Packages</h2>
          <p className="text-center text-gray-600 mb-12">Choose from our best curated experiences</p>

          <div className="grid md:grid-cols-2 gap-8">
            {packages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </div>

      {/* View Details Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold">View Details</h2>
            <p className="text-gray-600 mt-3">Explore package highlights, booking benefits, and travel support so you can choose the best trip for your needs.</p>
          </div>
          <Link to="/packages" className="self-start bg-emerald-600 text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-700 transition">
            View All Packages
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Transparent Pricing</h3>
            <p className="text-gray-600">Clear package breakdowns with no hidden costs so you know exactly what you’re booking.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Flexible Support</h3>
            <p className="text-gray-600">Our travel experts are available at every step to customize your itinerary and answer questions.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Trusted Experiences</h3>
            <p className="text-gray-600">Handpicked routes, stays, and activities with excellent traveler ratings.</p>
          </div>
        </div>
      </div>

      <Testimonials />

      {/* Call to Action */}
      <div className="bg-emerald-600 py-20 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Next Adventure?</h2>
          <p className="text-xl mb-10">Let us craft your dream vacation</p>
          <button
            onClick={() => navigate('/contact')}
            className="bg-white text-emerald-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </>
  );
}