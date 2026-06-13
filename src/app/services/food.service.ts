import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  constructor() {}

  foodItems = [
    {
      id: 1,
      name: 'Pizza',
      price: 299,
      category: 'Fast Food',
      imageUrl:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      description: 'Delicious cheesy pizza with your choice of toppings.',
    },
    {
      id: 2,
      name: 'Burger',
      price: 179,
      category: 'Fast Food',
      imageUrl:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      description: 'Delicious burger with fresh lettuce and tomato.',
    },
    {
      id: 3,
      name: 'White Sauce Pasta',
      price: 250,
      category: 'Italian',
      imageUrl:
        'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
      description: 'Creamy white sauce pasta with your choice of toppings.',
    },
  ];

  getFoodItems() {
    return this.foodItems;
  }

  getfoodItem(id: number) {
    return this.foodItems.find((item) => item.id === id);
  }
}
