'use client';

export default function RiderProfilePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Rider Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded" />
          <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
          <input type="tel" placeholder="Phone" className="w-full px-4 py-2 border rounded" />
          <input type="text" placeholder="Vehicle Type" className="w-full px-4 py-2 border rounded" />
          <button className="bg-orange-600 text-white px-6 py-2 rounded">Update</button>
        </form>
      </div>
    </div>
  );
}
