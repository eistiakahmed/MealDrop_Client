import Charts from '@/components/dashboard/Charts';
import StatCard from '@/components/dashboard/StatCard';

export default function AdminReportsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Reports & Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Revenue Today" value="$2,450" />
        <StatCard title="Orders Today" value="145" />
        <StatCard title="Active Users" value="892" />
        <StatCard title="Growth" value="+12%" />
      </div>
      <Charts />
    </div>
  );
}
