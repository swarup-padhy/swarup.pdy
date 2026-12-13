import { useEffect, useState } from 'react';

export function useSectionInView(
  sectionId: string,
  rootMargin = '-25% 0px -55% 0px',
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = document.getElementById(sectionId);
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionId, rootMargin]);

  return inView;
}
