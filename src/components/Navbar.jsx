import { useState } from 'react';
import { Menu, X, Plane } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <Plane className="text-emerald-600" size={32} />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Voyage</h1>
            <p className="text-xs text-emerald-600 -mt-1">Explore • Experience • Enjoy</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-emerald-600 transition">Home</Link>
          <Link to="/destinations" className="hover:text-emerald-600 transition">Destinations</Link>
          <Link to="/packages" className="hover:text-emerald-600 transition">Packages</Link>
          <Link to="/about" className="hover:text-emerald-600 transition">About</Link>
          <Link to="/contact" className="hover:text-emerald-600 transition">Contact</Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/contact')}
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-full hover:bg-emerald-700 transition font-medium"
          >
            Plan Trip
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col py-4 px-6 space-y-4 text-gray-700 font-medium">
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/destinations" onClick={() => setIsOpen(false)}>Destinations</Link>
            <Link to="/packages" onClick={() => setIsOpen(false)}>Packages</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/contact');
              }}
              className="bg-emerald-600 text-white py-3 rounded-full mt-4"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}