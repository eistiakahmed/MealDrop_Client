'use client';
import StatCard from '@/components/dashboard/StatCard';

export default function HotelDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Restaurant Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Orders" value="45" />
        <StatCard title="Active Orders" value="8" />
        <StatCard title="Total Foods" value="32" />
        <StatCard title="Revenue" value="$2,450" />
      </div>
    </div>
  );
}
