'use client';
import Table from '@/components/dashboard/Table';

export default function HotelFoodsPage() {
  const foods = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Foods</h1>
      <button className="bg-orange-600 text-white px-6 py-2 rounded mb-4">Add Food</button>
      <Table
        headers={['Name', 'Price', 'Category', 'Actions']}
        data={foods}
        renderRow={(food) => (
          <tr key={food.id}>
            <td className="px-6 py-4">{food.name}</td>
            <td className="px-6 py-4">${food.price}</td>
            <td className="px-6 py-4">{food.category}</td>
            <td className="px-6 py-4">
              <button className="text-blue-600">Edit</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
