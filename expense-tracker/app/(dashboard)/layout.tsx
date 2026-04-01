import React from 'react';
import { Sidebar } from '@/components/layout/sidebar';

export const metadata = {
  title: 'Dashboard - ExpenseTrack',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 md:overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
