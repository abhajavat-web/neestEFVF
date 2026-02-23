import type { Metadata } from 'next';
import ContactPage from './ContactPage';

export const metadata: Metadata = {
    title: 'Contact | EFV™ — Energy Frequency Vibration',
    description: "Get in touch with EFV™. We're here to help — send us a message anytime.",
};

export default function Contact() {
    return <ContactPage />;
}
