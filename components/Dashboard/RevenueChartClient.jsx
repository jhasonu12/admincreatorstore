"use client"

import dynamic from 'next/dynamic';
import React from 'react';

// Dynamically import the heavy chart only on client
const RevenueChart = dynamic(() => import('./RevenueChart'), { ssr: false });

export default function RevenueChartClient(props) {
  return <RevenueChart {...props} />;
}
