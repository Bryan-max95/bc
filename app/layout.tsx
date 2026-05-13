import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import NavbarWrapper from '@/components/NavbarWrapper';
import Footer from '@/components/Footer';
import { ContactProvider } from '@/context/ContactContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import ContactModal from '@/components/ContactModal';
import { CodeBackground } from '@/components/CodeBackground';
import { WhatsAppFloating } from '@/components/WhatsAppFloating';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'BWP Software | High-End Engineering',
  description: 'Custom software development, cloud infrastructure, and enterprise solutions by expert engineers.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-slate-900 bg-white" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <ContactProvider>
              <CodeBackground />
              <NavbarWrapper />
              <ContactModal />
              {children}
              <Footer />
              <WhatsAppFloating />
            </ContactProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
