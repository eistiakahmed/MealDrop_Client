export default function RiderPartnerPage() {
  return (
    <div className="w-11/12 mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Become a Delivery Rider</h1>
      <form className="max-w-lg space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="tel"
          placeholder="Phone"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="text"
          placeholder="Vehicle Type"
          className="w-full px-4 py-2 border rounded"
        />
        <button className="bg-orange-600 text-white px-6 py-2 rounded">
          Submit Application
        </button>
      </form>
    </div>
  );
}
