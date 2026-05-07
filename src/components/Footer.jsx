import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');

  const handleSubscribe = () => {
    if (!email.trim()) {
      setSubscriptionMessage('Please enter your email address.');
      return;
    }
    setSubscriptionMessage('Thanks for subscribing! You’ll receive our latest offers soon.');
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 text-white mb-4">
              <Plane size={32} />
              <h2 className="text-3xl font-bold">Voyage</h2>
            </div>
            <p className="text-sm leading-relaxed">
              Creating unforgettable travel experiences across India and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/destinations" className="hover:text-white transition">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-white transition">
                  Travel Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5" />
                <span>Sohna, Haryana, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>hello@voyage.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm mb-3">Subscribe for travel deals & offers</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="bg-gray-800 px-4 py-3 rounded-3xl focus:outline-none text-sm flex-1"
              />
              <button
                type="button"
                onClick={handleSubscribe}
                className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-3xl font-medium"
              >
                Join
              </button>
            </div>
            {subscriptionMessage && (
              <p className="mt-3 text-sm text-emerald-400">{subscriptionMessage}</p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          © 2026 Voyage Travels. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}