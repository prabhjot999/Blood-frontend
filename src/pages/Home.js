import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import DonorRegistrationModal from '../components/DonorRegistrationModal';
import { placeholderDrives } from '../data/placeholderData';

/**
 * Home Page Component (React Functional Component)
 * Features: Hero section, stats, call-to-action, impact showcase
 * 
 * TODO: Wire up backend API calls
 * - Fetch real-time stats from: GET /api/stats
 * - Fetch upcoming drives from: GET /api/drives?limit=3
 * - Fetch recent donors from: GET /api/donors/recent
 */
export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // TODO: Replace with API call - GET /api/stats
  // This should fetch real-time statistics from the backend
  // Example: useEffect(() => { fetch('/api/stats').then(res => res.json()).then(setStats) }, [])
  const stats = [
    { number: '5000+', label: 'Lives Saved', icon: '❤️' },
    { number: '2000+', label: 'Active Donors', icon: '🩸' },
    { number: '150+', label: 'Blood Drives', icon: '🏥' },
    { number: '24/7', label: 'Support', icon: '⏰' },
  ];

  // Use placeholder drives data (imported from placeholderData.js)
  // TODO: Replace with API call - GET /api/drives?status=upcoming&limit=3
  const upcomingDrives = placeholderDrives.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Enhanced Animations */}
      <section className="relative bg-gradient-to-br from-blood-50 via-white to-blood-100 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-10 right-10 w-32 h-32 bg-blood-200 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-10 left-10 w-40 h-40 bg-blood-300 rounded-full opacity-20 blur-3xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content with Staggered Animation */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                Give Blood.
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-blood-600 block"
                >
                  Save Lives.
                </motion.span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                Join thousands of heroes who donate blood and save lives every day. 
                Your donation makes a real difference in someone's life.
              </motion.p>
              
              {/* CTA Buttons with Animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/drives"
                    className="inline-block bg-gradient-to-r from-blood-600 to-blood-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    Find Donors
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-block bg-white text-blood-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blood-600"
                  >
                    Register to Donate
                  </button>
                </motion.div>
              </motion.div>
            </div>

            {/* Hero Image with Floating Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <motion.div
                animate={{
                  y: [-10, 10, -10],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-96 bg-gradient-to-br from-blood-200 to-blood-400 rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden"
              >
                {/* Pulse Effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                  className="absolute inset-0 bg-blood-500 rounded-3xl"
                />
                
                {/* Blood Drop with Bounce */}
                <motion.span
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-9xl relative z-10"
                >
                  🩸
                </motion.span>
              </motion.div>
              
              {/* Floating Hearts */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -top-4 -right-4 text-4xl"
              >
                ❤️
              </motion.div>
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  x: [0, -10, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-4 text-3xl"
              >
                💉
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blood-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Drives Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blood-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Blood Drives</h2>
            <p className="text-xl text-gray-600">Join us at these life-saving events</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Map through placeholder drive data */}
            {upcomingDrives.map((drive, index) => (
              <motion.div
                key={drive.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blood-600 to-blood-700 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{drive.title}</h3>
                  <div className="flex items-center gap-2 text-blood-100 mb-1">
                    <span>📅</span>
                    <span className="text-sm font-medium">{drive.dateFormatted}</span>
                  </div>
                  <div className="flex items-center gap-2 text-blood-100">
                    <span>📍</span>
                    <span className="text-sm">{drive.location}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm">
                    {drive.time} • {drive.slotsAvailable} slots available
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="block w-full bg-gradient-to-r from-blood-600 to-blood-700 text-white text-center px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      Register Now
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Drives Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/drives"
                className="inline-block bg-white text-blood-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blood-600"
              >
                View All Drives
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple steps to save a life</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Search Donors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className="bg-gradient-to-br from-white to-blood-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blood-100 relative overflow-hidden group"
            >
              {/* Animated Background on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blood-500 to-blood-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                initial={false}
              />
              
              {/* Step Number */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-blood-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                01
              </div>
              
              {/* Icon with Animation */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className="text-6xl mb-4"
              >
                🔍
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Search Donors</h3>
              <p className="text-gray-600 leading-relaxed">
                Find available blood donors in your area by blood type, location, and availability. Our smart matching system connects you instantly.
              </p>
              
              {/* Decorative Element */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 w-20 h-20 bg-blood-200 rounded-full opacity-20"
              />
            </motion.div>

            {/* Card 2: Connect Safely */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className="bg-gradient-to-br from-white to-blood-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blood-100 relative overflow-hidden group"
            >
              {/* Animated Background on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blood-500 to-blood-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                initial={false}
              />
              
              {/* Step Number */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-blood-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                02
              </div>
              
              {/* Icon with Animation */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className="text-6xl mb-4"
              >
                🤝
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Connect Safely</h3>
              <p className="text-gray-600 leading-relaxed">
                Reach out to verified donors through our secure platform. All donors are screened and profiles are verified for your safety.
              </p>
              
              {/* Decorative Element */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -right-4 w-20 h-20 bg-blood-200 rounded-full opacity-20"
              />
            </motion.div>

            {/* Card 3: Donate & Save Lives */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className="bg-gradient-to-br from-white to-blood-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blood-100 relative overflow-hidden group"
            >
              {/* Animated Background on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blood-500 to-blood-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                initial={false}
              />
              
              {/* Step Number */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-blood-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                03
              </div>
              
              {/* Icon with Animation */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className="text-6xl mb-4"
              >
                🩸
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Donate & Save Lives</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete the donation at a certified center. Your single donation can save up to three lives. Be a hero today!
              </p>
              
              {/* Decorative Element */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 w-20 h-20 bg-blood-200 rounded-full opacity-20"
              />
            </motion.div>
          </div>

          {/* CTA Below Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/how-it-works"
                className="inline-block bg-blood-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blood-700 transition-colors duration-300"
              >
                Learn More Details
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blood-600 to-blood-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Save Lives?</h2>
            <p className="text-xl mb-8 opacity-90">Join our community of heroes today</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-block bg-white text-blood-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Register Now
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Donor Registration Modal */}
      <DonorRegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
