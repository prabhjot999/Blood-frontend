import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

/**
 * Donor Registration Page
 * Form for new donors to register with validation
 */
export default function RegisterDonor() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    bloodType: '',
    age: '',
    weight: '',
    lastDonation: '',
    medicalConditions: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim() || !form.email.includes('@')) newErrors.email = 'Valid email required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number required';
    if (!form.bloodType) newErrors.bloodType = 'Blood type required';
    if (!form.age || form.age < 17 || form.age > 65) newErrors.age = 'Age must be between 17-65';
    if (!form.weight || form.weight < 110) newErrors.weight = 'Weight must be at least 110 lbs';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      setSubmitError('');
      try {
        // Resolve API base dynamically for LAN/mobile
        const API = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:5000`;
        const response = await axios.post(`${API}/api/donors`, form);
        console.log('Donor registered:', response.data);
        setSubmitted(true);
        // Reset form
        setForm({
          name: '',
          email: '',
          phone: '',
          bloodType: '',
          age: '',
          weight: '',
          lastDonation: '',
          medicalConditions: '',
        });
      } catch (error) {
        // Prefer backend message
        const serverMessage = error?.response?.data?.message || error?.message || 'Failed to register. Please try again.';
        // eslint-disable-next-line no-console
        console.error('Error registering donor:', error, '->', serverMessage);
        setSubmitError(serverMessage);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-lg"
        >
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering as a donor. We'll contact you soon with next steps.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSubmitted(false)}
            className="bg-gradient-to-r from-blood-600 to-blood-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg"
          >
            Register Another Donor
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Register as a Donor</h1>
            <p className="text-xl text-gray-600">Join our community of life-savers</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              {/* Blood Type */}
              <div>
                <label htmlFor="bloodType" className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Type *
                </label>
                <select
                  id="bloodType"
                  name="bloodType"
                  value={form.bloodType}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.bloodType ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                >
                  <option value="">Select blood type</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.bloodType && <p className="text-red-500 text-sm mt-1">{errors.bloodType}</p>}
              </div>

              {/* Age */}
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                  Age *
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.age ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                  placeholder="25"
                  min="17"
                  max="65"
                />
                {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
              </div>

              {/* Weight */}
              <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                  Weight (lbs) *
                </label>
                <input
                  type="number"
                  id="weight"
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.weight ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300`}
                  placeholder="150"
                  min="110"
                />
                {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
              </div>

              {/* Last Donation */}
              <div className="md:col-span-2">
                <label htmlFor="lastDonation" className="block text-sm font-medium text-gray-700 mb-2">
                  Last Donation Date (if applicable)
                </label>
                <input
                  type="date"
                  id="lastDonation"
                  name="lastDonation"
                  value={form.lastDonation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300"
                />
              </div>

              {/* Medical Conditions */}
              <div className="md:col-span-2">
                <label htmlFor="medicalConditions" className="block text-sm font-medium text-gray-700 mb-2">
                  Medical Conditions (Optional)
                </label>
                <textarea
                  id="medicalConditions"
                  name="medicalConditions"
                  value={form.medicalConditions}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blood-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Please list any medical conditions or medications..."
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className={`w-full bg-gradient-to-r from-blood-600 to-blood-700 text-white py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Submitting...' : 'Complete Registration'}
            </motion.button>

            <p className="text-center text-gray-500 text-sm mt-4">
              * Required fields
            </p>
            {submitError && (
              <p className="mt-4 text-center text-red-600 font-medium">{submitError}</p>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
