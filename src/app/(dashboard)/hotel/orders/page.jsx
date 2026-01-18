'use client';
import Table from '@/components/dashboard/Table';

export default function HotelOrdersPage() {
  const orders = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <Table
        headers={['Order ID', 'Customer', 'Status', 'Total', 'Actions']}
        data={orders}
        renderRow={(order) => (
          <tr key={order.id}>
            <td className="px-6 py-4">{order.id}</td>
            <td className="px-6 py-4">{order.customer}</td>
            <td className="px-6 py-4">{order.status}</td>
            <td className="px-6 py-4">${order.total}</td>
            <td className="px-6 py-4">
              <button className="text-green-600">Accept</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
