import React from 'react';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Creator Dashboard | Creator World',
  description: 'Manage your store, products, orders, and earnings in one place.',
};

/**
 * Dashboard Component
 * Mirrors `app/(site)/dashboard/page.jsx` and redirects to /admin/dashboard
 */
export default function Dashboard() {
  redirect('/admin/dashboard');
}
