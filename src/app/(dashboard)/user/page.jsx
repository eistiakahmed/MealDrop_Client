'use client';
import StatCard from '@/components/dashboard/StatCard';

export default function UserDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">User Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Orders" value="12" />
        <StatCard title="Pending" value="2" />
        <StatCard title="Completed" value="10" />
      </div>
    </div>
  );
}
