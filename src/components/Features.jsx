import React from 'react';
import { Mic, ClipboardCheck, Bot, Award } from 'lucide-react';

const FeatureCard = ({ icon, title, description, className }) => (
  <div className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center hover-lift hover-scale ${className || ''}`}>
    <div className="inline-block bg-blue-100 p-4 rounded-full mb-4 animate-pulse">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function Features({ className }) {
  return (
    <section id="features" className={`py-16 md:py-24 bg-gray-50 ${className || ''}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Global IELTS?</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            We are committed to providing the best learning experience to help you succeed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="animate-on-scroll">
            <FeatureCard
              icon={<Mic className="w-10 h-10 text-blue-600" />}
              title="Speaking Practice"
              description="Engage in one-on-one speaking sessions to build confidence and fluency."
            />
          </div>
          <div className="animate-on-scroll animation-delay-100">
            <FeatureCard
              icon={<ClipboardCheck className="w-10 h-10 text-blue-600" />}
              title="Realistic Mock Tests"
              description="Experience the real test environment with our full-length mock tests."
            />
          </div>
          <div className="animate-on-scroll animation-delay-200">
            <FeatureCard
              icon={<Bot className="w-10 h-10 text-blue-600" />}
              title="AI Band Score"
              description="Get instant, data-driven feedback and an estimated band score on your essays."
            />
          </div>
          <div className="animate-on-scroll animation-delay-300">
            <FeatureCard
              icon={<Award className="w-10 h-10 text-blue-600" />}
              title="Expert Feedback"
              description="Receive detailed feedback on your performance from certified IELTS trainers."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
