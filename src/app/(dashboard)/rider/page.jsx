'use client';
import StatCard from '@/components/dashboard/StatCard';

export default function RiderDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Rider Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Deliveries" value="128" />
        <StatCard title="Active" value="3" />
        <StatCard title="Completed Today" value="12" />
        <StatCard title="Earnings Today" value="$145" />
      </div>
    </div>
  );
}
