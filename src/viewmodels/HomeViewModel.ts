// src/viewmodels/HomeViewModel.ts
import { useState, useEffect } from 'react';
import { getFoods } from '../api/foodService';
import { Food } from '../models/Food';

export const useHomeViewModel = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    setLoading(true);
    const data = await getFoods();
    setFoods(data);
    setLoading(false);
  };

  return { foods, loading, reload: loadFoods };
};
