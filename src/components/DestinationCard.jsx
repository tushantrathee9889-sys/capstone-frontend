import { MapPin, Clock, Star } from 'lucide-react';

export default function DestinationCard({ dest }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
      <div className="relative">
        <img 
          src={dest.image} 
          alt={dest.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold">
          {dest.days}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <MapPin size={16} />
          {dest.location}
        </div>
        
        <h3 className="text-2xl font-bold mt-2 mb-1">{dest.name}</h3>
        <p className="text-gray-600 text-sm">{dest.desc}</p>
        
        <div className="flex justify-between items-center mt-6">
          <div className="flex items-center gap-1">
            <Star className="text-yellow-500 fill-yellow-500" size={18} />
            <span className="font-semibold">{dest.rating}</span>
          </div>
          <div>
            <span className="text-sm text-gray-500">Starting from</span>
            <p className="text-2xl font-bold text-emerald-600">{dest.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}