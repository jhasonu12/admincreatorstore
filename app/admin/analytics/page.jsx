import React from 'react';
import { Card } from '../../../components/Common';
import RevenueChartClient from '../../../components/Dashboard/RevenueChartClient';

export const metadata = { title: 'Analytics | Admin' };

export default function AnalyticsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-white'>Analytics</h1>
        <p className='text-sm text-gray-600 dark:text-gray-400'>Visualize your store performance</p>
      </div>

      <Card>
        <div className='h-80'>
          <RevenueChartClient />
        </div>
      </Card>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <Card>Top Products</Card>
        <Card>Sales by Region</Card>
        <Card>Conversion Rate</Card>
      </div>
    </div>
  );
}
