'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import orderService from '@/services/order.service';

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    orderService
      .getOrderById(params.orderId)
      .then(setOrder)
      .catch(console.error);
  }, [params.orderId]);

  if (!order) return <div>Loading...</div>;

  return (
    <div className="w-11/12 mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Order #{order.id}</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="mb-2">
          <strong>Status:</strong> {order.status}
        </p>
        <p className="mb-2">
          <strong>Total:</strong> ${order.total}
        </p>
        <p className="mb-2">
          <strong>Date:</strong> {order.date}
        </p>
      </div>
    </div>
  );
}
