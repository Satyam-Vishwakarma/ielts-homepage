import React from 'react';

export default function Contact({ className }) {
  return (
    <section id="contact" className={`py-16 md:py-24 bg-blue-600 text-white ${className || ''}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Journey?</h2>
            <p className="text-lg text-blue-100 mt-4 max-w-3xl mx-auto">
                Fill out the form below for a free consultation or to enroll in a course.
            </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8 text-gray-800 animate-on-scroll hover-lift">
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 animate-on-scroll animation-delay-100 hover-glow transition duration-300" 
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 animate-on-scroll animation-delay-200 hover-glow transition duration-300" 
                />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input 
                  type="tel" 
                  placeholder="Your Phone Number" 
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 animate-on-scroll animation-delay-300 hover-glow transition duration-300" 
                />
                 <select className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500 animate-on-scroll animation-delay-400 hover-glow transition duration-300">
                    <option>Select a Course</option>
                    <option>IELTS Comprehensive</option>
                    <option>IELTS Express</option>
                    <option>Writing & Speaking</option>
                 </select>
            </div>
            <textarea 
              placeholder="Your Message" 
              rows="4" 
              className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6 animate-on-scroll animation-delay-500 hover-glow transition duration-300"
            ></textarea>
            <div className="text-center animate-on-scroll animation-delay-600">
                <button type="submit" className="bg-blue-600 text-white text-lg font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md hover-lift hover-glow animate-pulse">
                    Send Message
                </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
