'use client';
import Table from '@/components/dashboard/Table';

export default function AvailableOrdersPage() {
  const orders = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Available Orders</h1>
      <Table
        headers={['Order ID', 'Restaurant', 'Distance', 'Payment', 'Actions']}
        data={orders}
        renderRow={(order) => (
          <tr key={order.id}>
            <td className="px-6 py-4">{order.id}</td>
            <td className="px-6 py-4">{order.restaurant}</td>
            <td className="px-6 py-4">{order.distance} km</td>
            <td className="px-6 py-4">${order.payment}</td>
            <td className="px-6 py-4">
              <button className="bg-green-600 text-white px-4 py-2 rounded">Accept</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
