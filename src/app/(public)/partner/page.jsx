import Link from 'next/link';

export default function PartnerPage() {
  return (
    <div className="w-11/12 mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Partner With Us</h1>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link
          href="/partner/restaurant"
          className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl"
        >
          <h2 className="text-2xl font-bold mb-4">Restaurant Partner</h2>
          <p className="text-gray-600">
            Join as a restaurant and reach more customers
          </p>
        </Link>
        <Link
          href="/partner/rider"
          className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl"
        >
          <h2 className="text-2xl font-bold mb-4">Delivery Rider</h2>
          <p className="text-gray-600">
            Become a rider and earn on your schedule
          </p>
        </Link>
      </div>
    </div>
  );
}
