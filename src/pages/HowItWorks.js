import React from 'react';
import { motion } from 'framer-motion';

/**
 * How It Works Page
 * Explains the blood donation process step-by-step
 */
export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Register',
      description: 'Sign up online or at a donation center. Fill out a quick health questionnaire.',
      icon: '📝',
    },
    {
      number: '02',
      title: 'Health Screening',
      description: 'A brief physical exam and blood test to ensure you\'re eligible to donate.',
      icon: '🩺',
    },
    {
      number: '03',
      title: 'Donation',
      description: 'The actual donation takes 8-10 minutes. Relax while you save lives!',
      icon: '🩸',
    },
    {
      number: '04',
      title: 'Refreshments',
      description: 'Enjoy snacks and drinks while you rest for 10-15 minutes.',
      icon: '🍪',
    },
  ];

  const eligibility = [
    'At least 17 years old (16 with parental consent)',
    'Weigh at least 110 pounds',
    'In good general health',
    'Not donated in the last 56 days',
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">How It Works</h1>
          <p className="text-xl text-gray-600">The donation process is simple, safe, and saves lives</p>
        </motion.div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="mb-12 last:mb-0"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gradient-to-br from-blood-500 to-blood-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="text-5xl mb-4">{step.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Eligibility */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-xl"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Eligibility Requirements</h2>
          <ul className="space-y-4">
            {eligibility.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-blood-600 text-2xl">✓</span>
                <span className="text-lg text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-gray-600 text-center">
            Have questions? <a href="/contact" className="text-blood-600 font-semibold hover:underline">Contact us</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
