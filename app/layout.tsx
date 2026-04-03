import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'NOMADDRIVERTHINH | Camper Van Rental & Sales',
  description: 'Your vehicle – your journey – your freedom. Rent or buy premium camper vans and camping containers for your next adventure.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth`}>
      <body className="bg-zinc-950 text-zinc-50 font-sans antialiased selection:bg-orange-500/30 selection:text-orange-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
