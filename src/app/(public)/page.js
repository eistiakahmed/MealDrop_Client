import Hero from '@/components/public/Hero';

export default function Home() {
  return (
    <div>
      <Hero />
      <section className="w-11/12 mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-8">
          Welcome to FoodApp
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          Order delicious food from your favorite restaurants and get it
          delivered fast!
        </p>
      </section>
    </div>
  );
}
