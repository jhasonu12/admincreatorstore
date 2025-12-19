import React from 'react';
import { Table, Card, Button } from '../../../components/Common';
import { Icon } from '@iconify/react/dist/iconify.js';

export const metadata = {
  title: 'Orders | Admin',
};

const sampleOrders = [
  { id: 'ORD-001', customer: 'Alice Johnson', total: '$120.00', status: 'Completed' },
  { id: 'ORD-002', customer: 'Bob Smith', total: '$85.00', status: 'Processing' },
  { id: 'ORD-003', customer: 'Carol Lee', total: '$42.50', status: 'Cancelled' },
];

export default function OrdersPage() {
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900 dark:text-white'>Orders</h1>
          <p className='text-sm text-gray-600 dark:text-gray-400'>Manage your store orders</p>
        </div>
        <div className='flex items-center gap-3'>
          <Button variant='outline' size='sm'>Export</Button>
          <Button size='sm'>Create Order</Button>
        </div>
      </div>

      <Card>
        <Table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sampleOrders.map((o) => (
              <tr key={o.id} className='hover:bg-gray-50 dark:hover:bg-gray-800'>
                <td className='font-medium'>{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.total}</td>
                <td>
                  <span className={`px-2 py-0.5 rounded text-xs ${o.status === 'Completed' ? 'bg-green-100 text-green-800' : o.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {o.status}
                  </span>
                </td>
                <td className='text-right'>
                  <Button variant='ghost' size='sm'>View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
