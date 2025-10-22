import { useCartStore } from '../store/useCartStore';
import { getFoods } from '../api/foodService';
import { useEffect, useState } from 'react';

export const useHomeViewModel = () => {
  const { addToCart } = useCartStore();
  const [foods, setFoods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      const data = await getFoods();
      setFoods(data);
      setLoading(false);
    };
    fetchFoods();
  }, []);

  return { foods, loading, addToCart };
};
