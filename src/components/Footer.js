import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Footer Component
 * Includes links, social media, copyright, and Google Maps on Contact page
 */
export default function Footer() {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        
        {/* Google Maps - Show only on Contact Page */}
        {isContactPage && (
          <div className="mb-12 bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-red-600 to-red-700">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Find Us on the Map
              </h3>
            </div>
            <div className="relative" style={{ height: '400px' }}>
              <iframe
                title="LifeFlow Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648718453!2d-73.98823492346654!3d40.74844097138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1697558400000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
            <div className="p-4 bg-gray-100">
              <a
                href="https://www.google.com/maps/dir//123+Donation+Drive"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Get Directions to Our Office
              </a>
            </div>
          </div>
        )}
        
        
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">LifeFlow</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting donors with those in need. Saving lives, one donation at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to="/drives" className="hover:text-white transition-colors">Upcoming Drives</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/register" className="hover:text-white transition-colors">Register as Donor</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Organize a Drive</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Volunteer</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Partner With Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📞 +1 (555) 123-4567</li>
              <li>📧 info@lifeflow.org</li>
              <li>📍 123 Donation Drive<br />Health City, HC 12345</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} LifeFlow. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
