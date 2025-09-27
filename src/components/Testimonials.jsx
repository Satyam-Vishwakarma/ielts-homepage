import React from 'react';

const TestimonialCard = ({ quote, name, score, avatar, className }) => (
    <div className={`bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col hover-lift hover-glow ${className || ''}`}>
      <div className="flex-grow text-gray-600 italic mb-6 animate-fade-in-up animation-delay-200">"{quote}"</div>
      <div className="flex items-center">
        <img 
          src={avatar} 
          alt={name} 
          className="w-14 h-14 rounded-full mr-4 border-2 border-blue-200 hover-scale transition duration-300" 
        />
        <div className="animate-fade-in-right animation-delay-300">
          <p className="font-bold text-gray-900">{name}</p>
          <p className="text-blue-600 font-semibold">{score}</p>
        </div>
      </div>
    </div>
);

export default function Testimonials({ className }) {
  return (
    <section id="testimonials" className={`py-16 md:py-24 bg-gray-50 ${className || ''}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Students Say</h2>
           <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            Real stories from students who achieved their goals with us.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="animate-on-scroll">
            <TestimonialCard
              quote="The personalized feedback on my writing tasks was a game-changer. I finally scored a 7.5 in writing! Highly recommended."
              name="Priya Sharma"
              score="Overall Band: 8.0"
              avatar="https://placehold.co/100x100/E9F5FF/3B82F6?text=P"
            />
          </div>
          <div className="animate-on-scroll animation-delay-100">
            <TestimonialCard
              quote="Global IELTS has the best tutors. They are incredibly supportive and their strategies for the reading section helped me save so much time."
              name="Rahul Verma"
              score="Overall Band: 7.5"
              avatar="https://placehold.co/100x100/E9F5FF/3B82F6?text=R"
            />
          </div>
          <div className="animate-on-scroll animation-delay-200">
            <TestimonialCard
              quote="The mock speaking tests made me feel so confident on the actual test day. I was able to speak fluently and got my desired score."
              name="Anjali Singh"
              score="Overall Band: 8.5"
              avatar="https://placehold.co/100x100/E9F5FF/3B82F6?text=A"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
