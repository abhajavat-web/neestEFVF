import type { Metadata } from 'next';
import AboutPage from './AboutPage';

export const metadata: Metadata = {
    title: 'About Us | EFV™ — Energy Frequency Vibration',
    description: "Learn about EFV™ by UWO™ — the world's first Alignment Intelligence framework created by Mr. Gurumukh P. Ahuja.",
};

export default function About() {
    return <AboutPage />;
}
