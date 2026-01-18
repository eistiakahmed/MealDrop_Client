export default function ContactPage() {
  return (
    <div className="w-11/12 mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      <form className="max-w-lg space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
        />
        <textarea
          placeholder="Message"
          rows="5"
          className="w-full px-4 py-2 border rounded"
        ></textarea>
        <button className="bg-orange-600 text-white px-6 py-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}
