export default function RestaurantPartnerPage() {
  return (
    <div className="w-11/12 mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Become a Restaurant Partner</h1>
      <form className="max-w-lg space-y-4">
        <input
          type="text"
          placeholder="Restaurant Name"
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
        <textarea
          placeholder="Address"
          rows="3"
          className="w-full px-4 py-2 border rounded"
        ></textarea>
        <button className="bg-orange-600 text-white px-6 py-2 rounded">
          Submit Application
        </button>
      </form>
    </div>
  );
}
