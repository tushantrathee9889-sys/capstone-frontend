import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ fullName: '', email: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatusMessage('Thanks! Your message has been sent. We’ll get back to you soon.');
    setFormData({ fullName: '', email: '', message: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center mb-4">Get in Touch</h1>
      <p className="text-center text-gray-600 mb-12">We'd love to hear from you</p>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-5 py-3 border rounded-2xl focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-3 border rounded-2xl focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-5 py-3 border rounded-3xl focus:outline-none focus:border-emerald-600"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-semibold hover:bg-emerald-700 transition"
            >
              Send Message
            </button>
            {statusMessage && (
              <p className="text-emerald-600 font-medium">{statusMessage}</p>
            )}
          </form>
        </div>

        <div className="space-y-8 pt-6">
          <div>
            <h3 className="font-semibold text-lg">Visit Us</h3>
            <p className="text-gray-600">Sector 12, Sohna, Haryana 122103</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Call Us</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-600">hello@voyage.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}