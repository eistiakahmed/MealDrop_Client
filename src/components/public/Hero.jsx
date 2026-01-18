import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-11/12 mx-auto bg-linear-to-r from-orange-500 to-red-600 text-white py-20">
      <div className=" px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Delicious Food Delivered Fast
        </h1>
        <p className="text-xl mb-8">Order from your favorite restaurants</p>
        <Link
          href="/foods"
          className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Order Now
        </Link>
      </div>
    </section>
  );
}
