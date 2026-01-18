'use client';
import StatCard from '@/components/dashboard/StatCard';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="1,234" />
        <StatCard title="Restaurants" value="89" />
        <StatCard title="Riders" value="156" />
        <StatCard title="Total Orders" value="5,678" />
      </div>
    </div>
  );
}
