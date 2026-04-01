'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Lock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold text-primary">ExpenseTrack</h1>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-32">
        <div className="text-center space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
            Take Control of Your Finances
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            ExpenseTrack Pro helps you track, categorize, and manage your expenses with powerful
            analytics and budgeting tools.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/register" className="w-full md:w-auto">
              <Button size="lg" className="w-full gap-2">
                Get Started <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/login" className="w-full md:w-auto">
              <Button size="lg" variant="outline" className="w-full">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Powerful Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="text-primary" size={24} />
              </div>
              <h4 className="text-lg font-semibold">Advanced Analytics</h4>
              <p className="text-gray-600">
                Visualize your spending with beautiful charts and detailed reports.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Zap className="text-secondary" size={24} />
              </div>
              <h4 className="text-lg font-semibold">Smart Budgets</h4>
              <p className="text-gray-600">
                Set budgets per category and get alerts when you're approaching limits.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lock className="text-primary" size={24} />
              </div>
              <h4 className="text-lg font-semibold">Secure & Private</h4>
              <p className="text-gray-600">
                Your data is encrypted and protected with industry-leading security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} ExpenseTrack Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
