import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { placeholderDrives } from '../data/placeholderData';
import DonorRegistrationModal from '../components/DonorRegistrationModal';

/**
 * Upcoming Drives Page Component (React Functional Component)
 * Features: Calendar view, event cards with images, detailed modal
 * 
 * TODO: Wire up backend API calls
 * - Fetch drives from: GET /api/drives?status=upcoming
 * - Register for drive: POST /api/drives/:id/register
 */
export default function UpcomingDrives() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'calendar'

  // Get drives for the selected date
  const getDrivesForDate = (date) => {
    return placeholderDrives.filter(drive => {
      const driveDate = new Date(drive.date);
      return driveDate.toDateString() === date.toDateString();
    });
  };

  // Check if a date has drives
  const hasEvents = (date) => {
    return placeholderDrives.some(drive => {
      const driveDate = new Date(drive.date);
      return driveDate.toDateString() === date.toDateString();
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const drivesOnSelectedDate = getDrivesForDate(selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blood-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blood-600 to-blood-700 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">Upcoming Blood Drives</h1>
            <p className="text-xl text-blood-100 mb-8">
              Find a convenient location and time to donate blood
            </p>
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  viewMode === 'grid'
                    ? 'bg-white text-blood-600 shadow-lg'
                    : 'bg-blood-500 text-white hover:bg-blood-400'
                }`}
              >
                📋 Grid View
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('calendar')}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  viewMode === 'calendar'
                    ? 'bg-white text-blood-600 shadow-lg'
                    : 'bg-blood-500 text-white hover:bg-blood-400'
                }`}
              >
                📅 Calendar View
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {viewMode === 'calendar' ? (
            /* Calendar View */
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Calendar */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Date</h2>
                  <Calendar
                    onChange={setSelectedDate}
                    value={selectedDate}
                    tileClassName={({ date }) =>
                      hasEvents(date) ? 'has-events' : null
                    }
                    className="custom-calendar w-full"
                  />
                  <style jsx>{`
                    .has-events {
                      background: #fecaca !important;
                      color: #991b1b !important;
                      font-weight: bold;
                    }
                  `}</style>
                </div>
              </motion.div>

              {/* Drives for Selected Date */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Drives on {formatDate(selectedDate)}
                </h2>
                {drivesOnSelectedDate.length > 0 ? (
                  <div className="space-y-6">
                    {drivesOnSelectedDate.map((drive) => (
                      <DriveCard
                        key={drive.id}
                        drive={drive}
                        onViewDetails={() => {
                          setSelectedDrive(drive);
                          setIsModalOpen(true);
                        }}
                        onRegister={() => setIsRegisterModalOpen(true)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                    <div className="text-6xl mb-4">📅</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      No Drives Scheduled
                    </h3>
                    <p className="text-gray-600">
                      There are no blood drives scheduled for this date. Please select another date.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          ) : (
            /* Grid View */
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  All Upcoming Blood Drives
                </h2>
                <p className="text-xl text-gray-600">
                  {placeholderDrives.length} events scheduled
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {placeholderDrives.map((drive, index) => (
                  <motion.div
                    key={drive.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <DriveCard
                      drive={drive}
                      onViewDetails={() => {
                        setSelectedDrive(drive);
                        setIsModalOpen(true);
                      }}
                      onRegister={() => setIsRegisterModalOpen(true)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Event Details Modal */}
      <DriveDetailModal
        drive={selectedDrive}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDrive(null);
        }}
        onRegister={() => {
          setIsModalOpen(false);
          setIsRegisterModalOpen(true);
        }}
      />

      {/* Donor Registration Modal */}
      <DonorRegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />
    </div>
  );
}

/**
 * Drive Card Component
 */
function DriveCard({ drive, onViewDetails, onRegister }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={drive.image}
          alt={drive.title}
          className="w-full h-full object-cover"
        />
        {drive.featured && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
            ⭐ Featured
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-blood-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {drive.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{drive.title}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <span>📅</span>
            <span className="text-sm">{drive.dateFormatted}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span>⏰</span>
            <span className="text-sm">{drive.time}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span>📍</span>
            <span className="text-sm">{drive.location}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {drive.description}
        </p>

        {/* Slots Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Slots Available</span>
            <span className="font-semibold">
              {drive.slotsAvailable}/{drive.totalSlots}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blood-500 to-blood-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((drive.totalSlots - drive.slotsAvailable) / drive.totalSlots) * 100}%`
              }}
            ></div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewDetails}
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-200 transition-colors"
          >
            View Details
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRegister}
            className="flex-1 bg-gradient-to-r from-blood-600 to-blood-700 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all"
          >
            Register
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Drive Detail Modal Component
 */
function DriveDetailModal({ drive, isOpen, onClose, onRegister }) {
  if (!drive) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Modal Header with Image */}
            <div className="relative h-64">
              <img
                src={drive.image}
                alt={drive.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-white text-gray-900 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
              {drive.featured && (
                <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold">
                  ⭐ Featured Event
                </div>
              )}
              <div className="absolute bottom-4 left-6">
                <h2 className="text-3xl font-bold text-white mb-2">{drive.title}</h2>
                <div className="flex items-center gap-2 text-white">
                  <span className="bg-blood-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {drive.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-16rem)]">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Left Column - Details */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Event Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-semibold text-gray-900">{drive.dateFormatted}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">⏰</span>
                      <div>
                        <p className="text-sm text-gray-500">Time</p>
                        <p className="font-semibold text-gray-900">{drive.time}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📍</span>
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-semibold text-gray-900">{drive.location}</p>
                        <p className="text-sm text-gray-600">{drive.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">👥</span>
                      <div>
                        <p className="text-sm text-gray-500">Organizer</p>
                        <p className="font-semibold text-gray-900">{drive.organizer}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📞</span>
                      <div>
                        <p className="text-sm text-gray-500">Contact</p>
                        <p className="font-semibold text-gray-900">{drive.contactPhone}</p>
                        <p className="text-sm text-blood-600">{drive.contactEmail}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">About This Drive</h3>
                  <p className="text-gray-600 mb-6">{drive.description}</p>

                  {/* Slots */}
                  <div className="bg-blood-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Available Slots</span>
                      <span className="text-lg font-bold text-blood-600">
                        {drive.slotsAvailable} / {drive.totalSlots}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blood-500 to-blood-600 h-3 rounded-full transition-all duration-300"
                        style={{
                          width: `${((drive.totalSlots - drive.slotsAvailable) / drive.totalSlots) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
                  <ul className="space-y-2 mb-6">
                    {drive.requirements.map((req, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-blood-600">✓</span>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 bg-gray-100 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onRegister}
                  className="flex-1 bg-gradient-to-r from-blood-600 to-blood-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  Register for This Drive
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
  const drives = [
    {
      id: 1,
      title: 'Community Center Blood Drive',
      date: 'October 25, 2025',
      time: '9:00 AM - 4:00 PM',
      location: 'Downtown Community Center, 123 Main St',
      slots: 45,
      registered: 28,
    },
    {
      id: 2,
      title: 'University Campus Drive',
      date: 'November 2, 2025',
      time: '10:00 AM - 6:00 PM',
      location: 'State University Student Center',
      slots: 60,
      registered: 42,
    },
    {
      id: 3,
      title: 'Corporate Office Drive',
      date: 'November 10, 2025',
      time: '11:00 AM - 3:00 PM',
      location: 'TechCorp Headquarters, Building A',
      slots: 30,
      registered: 15,
    },
    {
      id: 4,
      title: 'Holiday Special Drive',
      date: 'December 15, 2025',
      time: '8:00 AM - 5:00 PM',
      location: 'City Hospital Conference Hall',
      slots: 80,
      registered: 50,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Upcoming Blood Drives</h1>
          <p className="text-xl text-gray-600">Find a drive near you and save lives</p>
        </motion.div>

        {/* Drives Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {drives.map((drive, index) => {
            const availability = ((drive.slots - drive.registered) / drive.slots) * 100;
            
            return (
              <motion.div
                key={drive.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blood-600 to-blood-700 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{drive.title}</h3>
                  <div className="flex items-center gap-2 text-blood-100">
                    <span>📅</span>
                    <span>{drive.date}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-xl">⏰</span>
                      <span>{drive.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-xl">📍</span>
                      <span>{drive.location}</span>
                    </div>
                  </div>

                  {/* Availability Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Slots Available</span>
                      <span>{drive.slots - drive.registered} / {drive.slots}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${availability}%` }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full ${
                          availability > 50 ? 'bg-green-500' : availability > 25 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                      />
                    </div>
                  </div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/register"
                      className="block w-full bg-gradient-to-r from-blood-600 to-blood-700 text-white text-center px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Register for This Drive
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
