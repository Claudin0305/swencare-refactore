import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { TopBar } from '@/components/layout/TopBar';
import { DesktopSidebar } from '@/components/layout/DesktopSidebar';
import { MobileNavigation } from '@/components/layout/MobileNavigation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SWENCARE — Système d\'Information Hospitalier Intelligent',
  description: 'Prototype MVP v1.3 - Groupe DevOraHT - Architecture Next.js, Zod, Tailwind & Framer Motion',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-surface-app text-ink-primary antialiased font-sans">
        <AppProvider>
          <div className="flex min-h-screen">
            {/* Barre latérale Desktop (Style Stockate épuré) */}
            <DesktopSidebar />

            {/* Zone principale : TopBar + Contenu défilable + Bottom Dock Mobile */}
            <div className="flex-1 flex flex-col min-w-0">
              <TopBar />
              <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 lg:pb-8">
                {children}
              </main>
            </div>
          </div>

          {/* Navigation Mobile (Dock tactile inférieur + Drawer coulissant) */}
          <MobileNavigation />
        </AppProvider>
      </body>
    </html>
  );
}
