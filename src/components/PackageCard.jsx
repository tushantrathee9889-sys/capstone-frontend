import { Calendar, Users, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PackageCard({ pkg }) {
  const navigate = useNavigate();

  return (
    <div
      id={pkg.id ? `package-${pkg.id}` : undefined}
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <img 
        src={pkg.image} 
        alt={pkg.title}
        className="w-full h-64 object-cover"
      />
      
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{pkg.title}</h3>
            <p className="text-emerald-600 font-medium">{pkg.location}</p>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={20} fill="currentColor" />
            <span className="font-semibold text-gray-700">{pkg.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 mt-3 line-clamp-3">{pkg.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {pkg.highlights?.map((item, index) => (
            <span key={index} className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
              {item}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-6 mt-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Calendar size={18} />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={18} />
            <span>{pkg.people}</span>
          </div>
        </div>

        <div className="mt-6 border-t pt-6 text-sm text-gray-600 space-y-2">
          <p className="font-semibold text-gray-800">Includes:</p>
          <ul className="list-disc list-inside space-y-1">
            {pkg.inclusions?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm text-gray-500">Starting from</span>
            <p className="text-3xl font-bold text-emerald-600">{pkg.price}</p>
          </div>
          <button
            onClick={() => navigate(`/packages#package-${pkg.id}`)}
            className="bg-emerald-600 text-white px-8 py-3.5 rounded-2xl hover:bg-emerald-700 transition font-medium"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}