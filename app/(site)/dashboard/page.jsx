import React from 'react';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Creator Dashboard | Creator World',
  description: 'Manage your store, products, orders, and earnings in one place.',
};

/**
 * Legacy Dashboard Page
 * Redirects to /admin/dashboard
 */
export default function DashboardPage() {
  redirect('/admin/dashboard');
}
