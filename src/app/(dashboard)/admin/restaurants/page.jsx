'use client';
import Table from '@/components/dashboard/Table';

export default function AdminRestaurantsPage() {
  const restaurants = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Restaurants</h1>
      <Table
        headers={['Name', 'Email', 'Status', 'Orders', 'Actions']}
        data={restaurants}
        renderRow={(restaurant) => (
          <tr key={restaurant.id}>
            <td className="px-6 py-4">{restaurant.name}</td>
            <td className="px-6 py-4">{restaurant.email}</td>
            <td className="px-6 py-4">{restaurant.status}</td>
            <td className="px-6 py-4">{restaurant.orders}</td>
            <td className="px-6 py-4">
              <button className="text-blue-600">Edit</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
