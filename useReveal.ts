
import { useEffect, useRef } from 'react';

const useReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100');
          entry.target.classList.add('translate-y-0');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const el = ref.current;
    if (el) {
      el.classList.add('opacity-0');
      el.classList.add('translate-y-10');
      el.classList.add('transition-all');
      el.classList.add('duration-1000');
      el.classList.add('ease-out');
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return ref;
};

export default useReveal;
