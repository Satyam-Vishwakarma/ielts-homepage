import React from 'react';
import { ShieldCheck } from 'lucide-react';

const CourseCard = ({ title, price, duration, description, features, isPopular = false, className }) => (
  <div className={`bg-white p-8 rounded-lg shadow-lg transition-shadow duration-300 border flex flex-col hover-lift hover-scale ${isPopular ? 'border-blue-600 border-2 relative' : 'border-gray-200'} ${className || ''}`}>
    {isPopular && <div className="absolute top-0 right-4 -mt-4 bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full animate-pulse">POPULAR</div>}
    <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
    <div className="flex items-baseline mb-4">
        <span className="text-3xl font-extrabold text-gray-900">{price}</span>
        <span className="text-gray-500 ml-2">/ {duration}</span>
    </div>
    <p className="text-gray-600 mb-6 flex-grow">{description}</p>
    <ul className="space-y-3 mb-8">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center animate-on-scroll animation-delay-100" style={{ animationDelay: `${index * 100}ms` }}>
          <ShieldCheck className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
          <span className="text-gray-700">{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full mt-auto font-bold py-3 px-6 rounded-lg transition duration-300 hover-glow ${isPopular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}>
      Choose Plan
    </button>
  </div>
);

export default function Courses({ className }) {
  return (
    <section id="courses" className={`py-16 md:py-24 bg-white ${className || ''}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Courses</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            We offer a range of courses tailored to meet your specific needs and goals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="animate-on-scroll">
            <CourseCard
              title="IELTS Comprehensive"
              price="₹15,000"
              duration="8 Weeks"
              description="An in-depth course covering all four modules: Listening, Reading, Writing, and Speaking. Ideal for first-timers."
              features={['80+ hours of classes', '10 full-length mock tests', 'Personalized feedback', 'Doubt clearing sessions']}
            />
          </div>
          <div className="animate-on-scroll animation-delay-100">
            <CourseCard
              title="IELTS Express"
              price="₹8,000"
              duration="4 Weeks"
              description="A fast-paced crash course focusing on essential strategies and intensive practice. Perfect for last-minute prep."
              features={['40+ hours of classes', '5 full-length mock tests', 'Strategy workshops', 'Grammar review']}
              isPopular={true}
            />
          </div>
          <div className="animate-on-scroll animation-delay-200">
            <CourseCard
              title="Writing & Speaking"
              price="₹10,000"
              duration="6 Weeks"
              description="A specialized course designed to boost your score in the Writing and Speaking sections with expert guidance."
              features={['Focused skill development', 'Daily writing tasks', 'Mock speaking interviews', 'Advanced vocabulary']}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
