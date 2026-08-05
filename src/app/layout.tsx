import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import { PortalProvider } from '@/context/PortalContext';
import { AuthProvider } from '@/context/AuthContext';
import { SchemaMarkup } from '@/components/SchemaMarkup';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gavran-heritage.web.app'),
  title: 'Gavran Heritage Poultry | Built by the Adivasi community. Trusted by everyone.',
  description: 'Premium Adivasi community enterprise delivering 100% pure native free-range poultry, organic brown eggs, and traditional farm produce.',
  keywords: ['Gavran Poultry', 'Adivasi Poultry', 'Native Chicken', 'Free Range Chicken', 'Organic Eggs', 'Fresh Meat Delivery'],
  icons: { icon: '/logo.png' },
  openGraph: {
    title: 'Gavran Heritage Poultry',
    description: 'Premium Adivasi community enterprise delivering 100% pure native free-range poultry, organic brown eggs, and traditional farm produce.',
    url: 'https://gavran-heritage.web.app',
    siteName: 'Gavran Heritage Poultry',
    images: [{ url: '/logo.png', width: 800, height: 600 }],
    locale: 'en_IN',
    type: 'website',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth" style={{ backgroundColor: '#0B1E16' }}>
      <head>
        <SchemaMarkup />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4NCNM7N9P0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-4NCNM7N9P0');
          `}
        </Script>
      </head>
      <body className="dark:bg-brand-deep text-brand-charcoal dark:text-brand-ivory antialiased selection:bg-brand-gold selection:text-brand-forest">
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <CartProvider>
                <PortalProvider>
                  {children}
                </PortalProvider>
              </CartProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
