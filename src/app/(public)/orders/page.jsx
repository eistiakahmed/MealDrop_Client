'use client';
import { useState, useEffect } from 'react';
import orderService from '@/services/order.service';
import Link from 'next/link';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    orderService.getOrders().then(setOrders).catch(console.error);
  }, []);

  return (
    <div className="w-11/12 mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/orders/${order.id}`}
            className="block bg-white p-6 rounded-lg shadow hover:shadow-lg"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-gray-600">{order.status}</p>
              </div>
              <p className="font-bold">${order.total}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
