'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import foodService from '@/services/food.service';
import { useCart } from '@/hooks/useCart';

export default function FoodDetailPage() {
  const params = useParams();
  const [food, setFood] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    foodService.getFoodById(params.food_Id).then(setFood).catch(console.error);
  }, [params.food_Id]);

  if (!food) return <div>Loading...</div>;

  return (
    <div className="w-11/12 mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-200 h-96 rounded-lg"></div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{food.name}</h1>
          <p className="text-gray-600 mb-4">{food.description}</p>
          <p className="text-2xl font-bold text-orange-600 mb-6">
            ${food.price}
          </p>
          <button
            onClick={() => addToCart(food)}
            className="bg-orange-600 text-white px-8 py-3 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
