import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '700', '900'],
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500'],
});

export const metadata: Metadata = {
  title: 'Ester Bliss Co. — Drop. Fizz. Smile.',
  description: 'A hand-synthesized pineapple bath bomb. SCH4U Chemistry project.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable}`}
        style={{ margin: 0, backgroundColor: '#0e1a0e', fontFamily: 'var(--font-body)' }}
      >
        {children}
      </body>
    </html>
  );
}