import React, { useEffect, useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

// Animates a wrapper element (fade-up, fade-in, etc.)
export default function AnimatedSection({ children, className = '', animation = 'fade-up', style = {} }) {
  const ref = useScrollAnimation();
  return (
    <div ref={ref} className={`${animation} ${className}`} style={style}>
      {children}
    </div>
  );
}

// Animates each direct child card individually with stagger
export function AnimatedGrid({ children, className = '', style = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const cards = Array.from(container.children);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => {
      card.classList.add('card-animate');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
