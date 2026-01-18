'use client';
import Table from '@/components/dashboard/Table';

export default function AdminRidersPage() {
  const riders = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Riders</h1>
      <Table
        headers={['Name', 'Email', 'Status', 'Deliveries', 'Actions']}
        data={riders}
        renderRow={(rider) => (
          <tr key={rider.id}>
            <td className="px-6 py-4">{rider.name}</td>
            <td className="px-6 py-4">{rider.email}</td>
            <td className="px-6 py-4">{rider.status}</td>
            <td className="px-6 py-4">{rider.deliveries}</td>
            <td className="px-6 py-4">
              <button className="text-blue-600">Edit</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
