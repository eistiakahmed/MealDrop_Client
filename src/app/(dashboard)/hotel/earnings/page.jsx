import Charts from '@/components/dashboard/Charts';
import StatCard from '@/components/dashboard/StatCard';

export default function HotelEarningsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Earnings</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Today" value="$245" />
        <StatCard title="This Week" value="$1,450" />
        <StatCard title="This Month" value="$5,890" />
      </div>
      <Charts />
    </div>
  );
}
