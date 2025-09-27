import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero' 
import Features from './components/Features'
import Course from './components/Course'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  // Set up Intersection Observer for scroll animations
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once the animation is triggered, we can stop observing the element
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1, // Trigger when at least 10% of the element is visible
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before the element enters the viewport
    });
    
    animatedElements.forEach(element => {
      observer.observe(element);
    });
    
    // Clean up the observer when the component unmounts
    return () => {
      animatedElements.forEach(element => {
        observer.unobserve(element);
      });
    };
  }, []);

  return (
    <div className="App">
      <Header className="animate-fade-in" />
      <Hero className="animate-slide-in-up" />
      <div className="animate-on-scroll">
        <Features />
      </div>
      <div className="animate-on-scroll">
        <Course />
      </div>
      <div className="animate-on-scroll">
        <Testimonials />
      </div>
      <div className="animate-on-scroll">
        <Contact />
      </div>
      <Footer className="animate-fade-in animation-delay-300" />
    </div>
  )
}
export default App
