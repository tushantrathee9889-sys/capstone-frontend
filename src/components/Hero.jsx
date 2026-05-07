import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://i0.wp.com/www.beyondmyborder.com/wp-content/uploads/2017/11/DSC_8208.jpg?resize=1000%2C667&ssl=1')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Discover the <span className="text-emerald-400">World</span><br />
          Your Way
        </h1>
        <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Curated travel experiences, breathtaking destinations, and memories that last a lifetime.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/destinations')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-3 transition"
          >
            Explore Destinations
            <ArrowRight />
          </button>
          <button
            onClick={() => window.open('https://www.youtube.com/watch?v=3lmGfN-8C6I&pp=ygULdHJhdmVsIHZsb2c%3D', '_blank')}
            className="border border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition"
          >
            Watch Video
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center">
        <span className="text-sm mb-2">Scroll to explore</span>
        <div className="w-px h-12  from-transparent via-white/50 to-transparent"></div>
      </div>
    </div>
  );
}