import Link from 'next/link';
import Image from 'next/image';

export default function FoodCard({ food }) {
  return (
    <Link href={`/foods/${food.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="relative h-48">
        <Image src={food.image || '/placeholder.jpg'} alt={food.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{food.name}</h3>
        <p className="text-gray-600 text-sm">{food.description}</p>
        <p className="text-orange-600 font-bold mt-2">${food.price}</p>
      </div>
    </Link>
  );
}
