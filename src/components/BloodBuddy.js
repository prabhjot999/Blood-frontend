import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * BloodBuddy - AI Chat Assistant Component
 * Friendly chatbot that answers blood donation FAQs
 * Features: Floating button, chat window, pre-programmed responses, typing animation
 */
export default function BloodBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm BloodBuddy 🩸 Your friendly blood donation assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // FAQ Database with keywords and responses
  const faqDatabase = [
    {
      keywords: ['eligibility', 'eligible', 'can i donate', 'qualify', 'requirements'],
      response: "To be eligible to donate blood, you must:\n• Be at least 17 years old (16 with parental consent in some states)\n• Weigh at least 110 pounds\n• Be in good general health\n• Not have donated blood in the last 56 days\n\nSome medical conditions may affect eligibility. Always consult with our staff!"
    },
    {
      keywords: ['process', 'how long', 'duration', 'time', 'takes'],
      response: "The blood donation process typically takes 45-60 minutes:\n• Registration & health screening: 10-15 min\n• Actual donation: 8-10 min\n• Rest & refreshments: 10-15 min\n\nThe needle insertion is just a quick pinch. Most donors find it very easy!"
    },
    {
      keywords: ['safe', 'safety', 'sterile', 'clean', 'needle'],
      response: "Blood donation is completely safe! 🛡️\n• All equipment is sterile and used only once\n• You cannot get HIV, hepatitis, or any disease from donating\n• Trained medical professionals oversee every donation\n• Your body replenishes donated blood within 24-48 hours"
    },
    {
      keywords: ['benefits', 'why donate', 'help', 'importance'],
      response: "Donating blood saves lives! 💖\n• One donation can save up to 3 lives\n• Blood cannot be manufactured - we rely on donors\n• Every 2 seconds, someone needs blood\n• You get a free health screening\n• Donors report feeling emotionally fulfilled"
    },
    {
      keywords: ['prepare', 'before donation', 'eat', 'drink', 'preparation'],
      response: "Here's how to prepare for donation:\n✅ Drink plenty of water (16oz extra)\n✅ Eat a healthy meal before donating\n✅ Get a good night's sleep\n✅ Bring your ID\n✅ Wear comfortable clothing\n❌ Avoid fatty foods before donation\n❌ Don't donate on an empty stomach"
    },
    {
      keywords: ['after', 'post donation', 'recovery', 'rest'],
      response: "After donating blood:\n• Rest for 10-15 minutes and have refreshments\n• Drink extra fluids for the next 24 hours\n• Avoid heavy lifting for 5 hours\n• Keep the bandage on for several hours\n• Eat iron-rich foods to replenish your blood\n• Resume normal activities within 24 hours"
    },
    {
      keywords: ['types', 'blood type', 'blood group', 'o positive', 'ab', 'rh'],
      response: "Blood types and their demand:\n🅾️ O- (Universal donor): Highest demand!\n🅾️ O+: Most common type\n🅰️ A-: Rare, high demand\n🅰️ A+: Common\n🅱️ B-: Rare\n🅱️ B+: Less common\n🆎 AB-: Rarest type\n🆎 AB+ (Universal receiver): Can receive any type"
    },
    {
      keywords: ['schedule', 'appointment', 'book', 'register', 'sign up'],
      response: "Ready to donate? Here's how to schedule:\n📅 Click 'Register to Donate' button in the navigation\n📅 Visit our 'Upcoming Drives' page for events near you\n📅 Call our hotline: +1 (555) 123-4567\n📅 Walk-ins are welcome during business hours!\n\nThank you for being a hero! 🦸"
    },
    {
      keywords: ['frequency', 'how often', 'again', 'next donation'],
      response: "Donation frequency guidelines:\n🩸 Whole blood: Every 56 days (8 weeks)\n🩸 Power Red (double red cells): Every 112 days (16 weeks)\n🩸 Platelets: Every 7 days (up to 24 times/year)\n🩸 Plasma: Every 28 days\n\nYour body needs time to replenish!"
    },
    {
      keywords: ['side effects', 'feel', 'dizzy', 'faint', 'bruise'],
      response: "Most donors feel great! But some may experience:\n• Slight lightheadedness (rare)\n• Minor bruising at needle site\n• Fatigue for a few hours\n\n⚠️ If you feel dizzy, sit/lie down immediately and tell staff.\n✅ 95% of donors have no side effects at all!"
    },
    {
      keywords: ['tattoo', 'piercing', 'recent'],
      response: "Tattoos & piercings:\n• Wait 3 months after getting a tattoo from a non-regulated facility\n• Tattoos from regulated facilities: Can donate immediately\n• Piercings: Wait 3 months if done with a reusable gun\n• Ear piercings with single-use equipment: Donate immediately!"
    },
    {
      keywords: ['medication', 'medicine', 'drugs', 'prescription'],
      response: "Most medications are fine! ✅\n• Blood pressure meds: Usually OK\n• Birth control: OK\n• Antibiotics: Wait 24 hours after last dose\n• Blood thinners: May defer you\n\n⚠️ Please inform our staff about ALL medications. They'll determine eligibility."
    },
    {
      keywords: ['contact', 'phone', 'email', 'address', 'location'],
      response: "Contact us:\n📞 Phone: +1 (555) 123-4567\n📧 Email: info@lifeflow.org\n📍 Address: 123 Donation Drive, Health City, HC 12345\n🕐 Hours: Mon-Fri 8AM-8PM, Sat-Sun 9AM-5PM\n\nVisit our Contact page for a map and contact form!"
    },
    {
      keywords: ['thank', 'thanks', 'appreciate'],
      response: "You're so welcome! 💖 Thank YOU for considering blood donation. Every donation makes a real difference. You're a hero! 🦸‍♀️🦸‍♂️"
    },
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'],
      response: "Hello! 👋 Great to hear from you! How can I help you with blood donation today?"
    }
  ];

  // Quick suggestion buttons
  const quickSuggestions = [
    "Am I eligible?",
    "How long does it take?",
    "Is it safe?",
    "How to prepare?",
    "Schedule appointment"
  ];

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Find matching response from FAQ database
  const findResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for exact matches first
    for (let faq of faqDatabase) {
      if (faq.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return faq.response;
      }
    }

    // Default response if no match found
    return "I'm not sure about that specific question. 🤔 Try asking about:\n• Eligibility requirements\n• Donation process & duration\n• Safety & side effects\n• Preparation tips\n• Blood types\n• Scheduling appointments\n\nOr call us at +1 (555) 123-4567 for personalized help!";
  };

  // Handle sending message
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing and respond
    setTimeout(() => {
      const botResponse = findResponse(inputText);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  // Handle quick suggestion click
  const handleSuggestionClick = (suggestion) => {
    setInputText(suggestion);
    // Auto-send after a brief delay
    setTimeout(() => {
      setInputText(suggestion);
      handleSendMessage();
    }, 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-blood-600 to-blood-700 text-white rounded-full p-4 shadow-2xl hover:shadow-blood-600/50 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" />
            </svg>
            {/* Notification Badge */}
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              !
            </span>
          </div>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blood-600 to-blood-700 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <span className="text-3xl">🩸</span>
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">BloodBuddy</h3>
                  <p className="text-xs text-red-100">Always here to help 24/7</p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-blood-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 shadow-md rounded-bl-none border border-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-red-100' : 'text-gray-400'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white p-3 rounded-2xl shadow-md rounded-bl-none border border-gray-200">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Quick Suggestions - Show only if chat is fresh */}
              {messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-2"
                >
                  <p className="text-xs text-gray-500 text-center">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs bg-white border border-blood-300 text-blood-600 px-3 py-1.5 rounded-full hover:bg-blood-50 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blood-500 focus:border-transparent"
                />
                <motion.button
                  onClick={handleSendMessage}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blood-600 text-white p-2 rounded-full hover:bg-blood-700 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </motion.button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">
                Powered by ❤️ LifeFlow AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
