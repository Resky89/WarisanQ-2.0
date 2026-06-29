'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollInitializer() {
  useEffect(() => {
    // Only run on client-side
    if (typeof window === 'undefined') return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    let scroll: any;

    (async () => {
      try {
        // Dynamically import locomotive-scroll
        const LocomotiveScroll = (await import('locomotive-scroll')).default;
        
        scroll = new LocomotiveScroll({
          lenisOptions: {
            lerp: 0.1, // Smoothness coefficient
            duration: 1.2,
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            syncTouch: false, // Maintain native high-performance mobile scrolling!
            wheelMultiplier: 1,
            touchMultiplier: 2,
          },
        });

        ScrollTrigger.refresh();
      } catch (error) {
        console.error('Failed to initialize Locomotive Scroll:', error);
      }
    })();

    return () => {
      if (scroll) {
        try {
          scroll.destroy();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  return null;
}
