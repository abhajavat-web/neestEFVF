'use client';

import { useEffect } from 'react';

export default function ParticlesBackground() {
    useEffect(() => {
        // Load particles.js from CDN dynamically
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js';
        script.onload = () => {
            if ((window as any).particlesJS) {
                (window as any).particlesJS('particles-js', {
                    particles: {
                        number: { value: 60, density: { enable: true, value_area: 900 } },
                        color: { value: '#FFD369' },
                        shape: { type: 'circle' },
                        opacity: { value: 0.15, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.05, sync: false } },
                        size: { value: 2, random: true },
                        line_linked: { enable: true, distance: 150, color: '#FFD369', opacity: 0.06, width: 1 },
                        move: { enable: true, speed: 0.4, direction: 'none', random: true, straight: false, out_mode: 'out' },
                    },
                    interactivity: {
                        detect_on: 'canvas',
                        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: false }, resize: true },
                        modes: { grab: { distance: 140, line_linked: { opacity: 0.3 } } },
                    },
                    retina_detect: true,
                });
            }
        };
        document.head.appendChild(script);

        return () => {
            // Cleanup
            if ((window as any).pJSDom && (window as any).pJSDom.length > 0) {
                (window as any).pJSDom[0].pJS.fn.vendors.destroypJS();
                (window as any).pJSDom = [];
            }
        };
    }, []);

    return <div id="particles-js" />;
}
