// src/api/foodService.ts
import { Food } from '../models/Food';

export const getFoods = async (): Promise<Food[]> => {
  return [
    {
      id: 1,
      name: 'Margherita Pizza',
      price: 250,
      image: 'https://picsum.photos/200/200',
      description: 'Classic cheese pizza with tomato base.',
    },
    {
      id: 2,
      name: 'Veg Burger',
      price: 150,
      image: 'https://picsum.photos/200/201',
      description: 'Crispy veggie patty with fresh lettuce.',
    },
    {
      id: 3,
      name: 'Paneer Biryani',
      price: 220,
      image: 'https://picsum.photos/200/202',
      description: 'Aromatic rice with spicy paneer masala.',
    },
  ];
};
