import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PackageCard from '../components/PackageCard';

const allPackages = [
  {
    id: 1,
    title: "Kerala Backwaters",
    location: "Alleppey, Kerala",
    image: "https://www.tripsavvy.com/thmb/UoylMLyzOBPdDp34ForEiJd9m3s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-522478216-5ab12c4e3de4230036949cee.jpg",
    price: "₹18,999",
    duration: "7 Days 6 Nights",
    people: "2-10 People",
    rating: 4.9,
    description: "Houseboat adventure in the beautiful backwaters of Kerala.",
    highlights: [
      "Luxury houseboat stay",
      "Private Ayurvedic spa",
      "Village culture tour"
    ],
    inclusions: [
      "Daily breakfast",
      "Private transfers",
      "Guided excursions"
    ]
  },
  {
    id: 2,
    title: "Ladakh Adventure",
    location: "Leh, Ladakh",
    image: "https://cdn.bajajauto.com/-/media/ktm/pro-experience/tours/tour-stories-img/mob/ride-stories-mob_0002_great-ladakh-tour-completed.jpg",
    price: "₹28,999",
    duration: "8 Days 7 Nights",
    people: "4-12 People",
    rating: 4.8,
    description: "Explore the land of high passes and monasteries.",
    highlights: [
      "Pangong Lake sunset",
      "Monastery visits",
      "Scenic high-altitude ride"
    ],
    inclusions: [
      "3-star accommodations",
      "Local guide support",
      "Sightseeing permits"
    ]
  },
  {
    id: 3,
    title: "Goa Beach Escape",
    location: "Goa",
    image: "https://www.shoreexcursionsgroup.com/img/tour/ASGOBEACHBEERTOUR-2.jpg",
    price: "₹13,999",
    duration: "5 Days 4 Nights",
    people: "2-8 People",
    rating: 4.7,
    description: "Sun, sand, parties and relaxation.",
    highlights: [
      "Beach club access",
      "Water sports package",
      "Sunset cruise"
    ],
    inclusions: [
      "Sea-facing room",
      "Breakfast included",
      "Airport shuttle"
    ]
  }
];

export default function Packages() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  return (
    <div className="pt-10 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-semibold">Travel made simple</p>
          <h1 className="text-5xl font-bold mt-3">Travel Packages</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-lg">
            Discover professionally designed itineraries with clear inclusions, flexible support, and unforgettable local experiences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-16">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3">Transparent Pricing</h2>
            <p className="text-gray-600">See what’s included in every package and avoid unexpected costs.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3">Local Expertise</h2>
            <p className="text-gray-600">Each itinerary is crafted by regional specialists for authentic travel moments.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3">Easy Support</h2>
            <p className="text-gray-600">Book with confidence thanks to dedicated assistance and fast response.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPackages.map(pkg => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </div>
  );
}