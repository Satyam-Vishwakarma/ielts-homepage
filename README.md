# Global IELTS Website

A responsive landing page for an IELTS coaching institute built with React and Tailwind CSS.

## Features

- Modern UI with responsive design
- Interactive elements with animations
- Component-based architecture
- Optimized for performance

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React icons

## Animation Features

I spent some time adding different types of animations to make the site more engaging:

- Landing animations when the page loads
- Scroll-triggered animations using Intersection Observer
- Hover effects on interactive elements
- Staggered animations for lists and grids

The animations are defined in the tailwind.config.js file and the scroll animations are handled in App.jsx with the Intersection Observer API.

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

The site is divided into several components:
- Header - Navigation bar
- Hero - Main banner section
- Features - Key selling points
- Course - Course offerings
- Testimonials - Student reviews
- Contact - Inquiry form
- Footer - Site footer

Each component has its own animations and responsive design.

## Notes

I had some trouble with the mobile menu animations at first but fixed it by using a combination of state changes and CSS transitions. The scroll animations were tricky to get right - had to make sure they weren't too distracting.

If I had more time, I'd probably add some unit tests and maybe implement dark mode.

---

Let me know if you have any questions!