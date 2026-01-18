'use client';
import Table from '@/components/dashboard/Table';

export default function DeliveriesPage() {
  const deliveries = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Deliveries</h1>
      <Table
        headers={['Order ID', 'Customer', 'Status', 'Payment']}
        data={deliveries}
        renderRow={(delivery) => (
          <tr key={delivery.id}>
            <td className="px-6 py-4">{delivery.id}</td>
            <td className="px-6 py-4">{delivery.customer}</td>
            <td className="px-6 py-4">{delivery.status}</td>
            <td className="px-6 py-4">${delivery.payment}</td>
          </tr>
        )}
      />
    </div>
  );
}
