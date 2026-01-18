'use client';
import Table from '@/components/dashboard/Table';

export default function AdminUsersPage() {
  const users = [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Users</h1>
      <Table
        headers={['Name', 'Email', 'Role', 'Status', 'Actions']}
        data={users}
        renderRow={(user) => (
          <tr key={user.id}>
            <td className="px-6 py-4">{user.name}</td>
            <td className="px-6 py-4">{user.email}</td>
            <td className="px-6 py-4">{user.role}</td>
            <td className="px-6 py-4">{user.status}</td>
            <td className="px-6 py-4">
              <button className="text-blue-600">Edit</button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
