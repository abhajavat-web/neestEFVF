import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Energy Frequency Vibration | Official Platform',
  description:
    "EFV™ by UWO™ — the world's first Alignment Intelligence system designed to elevate your Energy, Frequency & Vibration.",
  keywords: 'EFV, Energy Frequency Vibration, UWO, alignment intelligence, self-help, books',
  openGraph: {
    title: 'Energy Frequency Vibration | Official Platform',
    description: "EFV™ by UWO™ — the world's first Alignment Intelligence system.",
    type: 'website',
  },
};

import SecurityLayer from '@/components/Common/SecurityLayer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* ... fonts and css links ... */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700;1,900&family=Inter:wght@300;400;500;600;700;800&family=Montserrat:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;600;700&family=Dancing+Script:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/animations.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/css/product-modal.css" />
        <link rel="stylesheet" href="/css/auth-premium.css" />
        <link rel="stylesheet" href="/css/dashboard-v2.css" />
        <link rel="stylesheet" href="/css/chatbot.css" />
        <link rel="stylesheet" href="/css/security.css" />
      </head>
      <body>
        <SecurityLayer />
        {children}
      </body>
    </html>
  );
}
