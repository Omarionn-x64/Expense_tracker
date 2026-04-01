import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'ExpenseTrack - Personal Finance Management',
  description:
    'Track, categorize, and manage your daily expenses with ease. ExpenseTrack Pro provides powerful analytics and budgeting tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
