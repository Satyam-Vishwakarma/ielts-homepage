import React from 'react';

export default function Hero({ className }) {
  return (
    <section className={`bg-white ${className || ''}`}>
      <div className="container mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 lg:w-3/5 text-center md:text-left mb-10 md:mb-0">
          <h1 className="animate-fade-in-left text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            Achieve Your <span className="text-blue-600 animate-fade-in animation-delay-200">IELTS Dream Score</span>
          </h1>
          <p className="animate-fade-in-up animation-delay-300 text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
            Join thousands of successful students who have aced the IELTS test with our expert guidance, comprehensive materials, and personalized coaching.
          </p>
          <div className="animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#courses" className="bg-blue-600 text-white text-lg font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md hover-lift hover-glow">
              Explore Courses
            </a>
            <a href="#contact" className="bg-gray-200 text-gray-800 text-lg font-semibold px-8 py-3 rounded-lg hover:bg-gray-300 transition duration-300 shadow-md hover-lift">
              Free Consultation
            </a>
          </div>
        </div>
        <div className="md:w-1/2 lg:w-2/5 animate-slide-in-right animation-delay-200">
          <img 
            src="https://images.ctfassets.net/unrdeg6se4ke/sBfmX3tYtvAJi7zkAl07I/5b689ab11052e5b469511056bd3cf297/banner_5.jpg?&fm=avif&w=1440&h=516" 
            alt="Students celebrating IELTS success" 
            className="rounded-lg shadow-2xl w-full h-auto hover-scale transition duration-500"
          />
        </div>
      </div>
    </section>
  );
}
