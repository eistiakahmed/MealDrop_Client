'use client';
import Table from '@/components/dashboard/Table';

export default function UserOrdersPage() {
  const orders = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <Table
        headers={['Order ID', 'Date', 'Status', 'Total']}
        data={orders}
        renderRow={(order) => (
          <tr key={order.id}>
            <td className="px-6 py-4">{order.id}</td>
            <td className="px-6 py-4">{order.date}</td>
            <td className="px-6 py-4">{order.status}</td>
            <td className="px-6 py-4">${order.total}</td>
          </tr>
        )}
      />
    </div>
  );
}
