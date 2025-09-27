import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ className }) {
  return (
    <footer className={`bg-gray-800 text-white ${className || ''}`}>
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 animate-fade-in">
            <h3 className="text-xl font-bold mb-4 animate-fade-in-left">Global IELTS</h3>
            <p className="text-gray-400 animate-fade-in-up animation-delay-100">Your trusted partner in achieving IELTS success. We provide top-notch coaching to help you reach your academic and immigration goals.</p>
          </div>
          <div className="animate-fade-in animation-delay-200">
            <h3 className="text-xl font-bold mb-4 animate-fade-in-left">Quick Links</h3>
            <ul className="space-y-2">
              <li className="animate-on-scroll" style={{ animationDelay: '100ms' }}>
                <a href="#features" className="hover:text-blue-400 transition-colors hover-lift inline-block">Why Us</a>
              </li>
              <li className="animate-on-scroll" style={{ animationDelay: '200ms' }}>
                <a href="#courses" className="hover:text-blue-400 transition-colors hover-lift inline-block">Courses</a>
              </li>
              <li className="animate-on-scroll" style={{ animationDelay: '300ms' }}>
                <a href="#testimonials" className="hover:text-blue-400 transition-colors hover-lift inline-block">Testimonials</a>
              </li>
              <li className="animate-on-scroll" style={{ animationDelay: '400ms' }}>
                <a href="#" className="hover:text-blue-400 transition-colors hover-lift inline-block">FAQs</a>
              </li>
            </ul>
          </div>
          <div className="animate-fade-in animation-delay-300">
            <h3 className="text-xl font-bold mb-4 animate-fade-in-left">Contact Us</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start animate-on-scroll" style={{ animationDelay: '100ms' }}>
                <MapPin className="w-5 h-5 mr-3 mt-1 text-blue-400 flex-shrink-0 animate-pulse" />
                <span>123 Learning Lane, Education City, New Delhi, India</span>
              </li>
              <li className="flex items-center animate-on-scroll" style={{ animationDelay: '200ms' }}>
                <Mail className="w-5 h-5 mr-3 text-blue-400 animate-pulse" />
                <a href="mailto:contact@globalielts.com" className="hover:text-blue-400 hover-lift inline-block">contact@globalielts.com</a>
              </li>
              <li className="flex items-center animate-on-scroll" style={{ animationDelay: '300ms' }}>
                <Phone className="w-5 h-5 mr-3 text-blue-400 animate-pulse" />
                <a href="tel:+911234567890" className="hover:text-blue-400 hover-lift inline-block">+91 12345 67890</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500 animate-fade-in animation-delay-500">
          <p>&copy; {new Date().getFullYear()} Global IELTS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
