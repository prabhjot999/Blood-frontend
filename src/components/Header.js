import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Header Component with Navigation
 * Features: Logo with blood drop icon, nav links, prominent Register/Donate button
 * Responsive design with mobile menu
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with Blood Drop Icon */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-10 h-10 bg-gradient-to-br from-blood-500 to-blood-700 rounded-full flex items-center justify-center shadow-lg"
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </motion.div>
            <span className="text-2xl font-bold text-blood-700 group-hover:text-blood-600 transition-colors">
              LifeFlow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blood-600 transition-colors font-medium">
              Home
            </Link>
            <Link to="/how-it-works" className="text-gray-700 hover:text-blood-600 transition-colors font-medium">
              How it Works
            </Link>
            <Link to="/drives" className="text-gray-700 hover:text-blood-600 transition-colors font-medium">
              Upcoming Drives
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-blood-600 transition-colors font-medium">
              Awareness
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blood-600 transition-colors font-medium">
              Contact
            </Link>
            
            {/* Prominent Register/Donate Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/register"
                className="bg-gradient-to-r from-blood-600 to-blood-700 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:from-blood-700 hover:to-blood-800"
              >
                Register to Donate
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 py-4 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-blood-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/how-it-works" className="text-gray-700 hover:text-blood-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                How it Works
              </Link>
              <Link to="/drives" className="text-gray-700 hover:text-blood-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Upcoming Drives
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-blood-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Awareness
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blood-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-blood-600 to-blood-700 text-white px-6 py-2.5 rounded-full font-semibold text-center shadow-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Register to Donate
              </Link>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
