import type { Metadata } from 'next';
import { Big_Shoulders, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import QueryClientProvider from '@/lib/tanstack-query/provider';

const display = Big_Shoulders({
  variable: '--font-big-shoulders',
  subsets: ['latin'],
});

const sans = Hanken_Grotesk({
  variable: '--font-hanken',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'SeatLock',
  description: 'Browse live shows and lock in your seats.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* TODO (post-deploy, not now): scope this provider into the booking routes
            (e.g. app/events/[id]/layout.tsx) so TanStack Query isn't bundled on the
            public pages — events list is SSR, login is plain fetch. Ship the flow first. */}
        <QueryClientProvider>{children}</QueryClientProvider>
      </body>
    </html>
  );
}
