export type FoodCategory = 'protein' | 'vegetarian' | 'sides';

export interface NutritionFacts {
  servingSize: string;
  calories: number;
  totalFatG: number;
  saturatedFatG: number;
  sodiumMg: number;
  totalCarbsG: number;
  dietaryFiberG: number;
  sugarsG: number;
  proteinG: number;
}

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  pricePerPortion: number;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  nutrition: NutritionFacts;
}

export type DayKey =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export interface DayMenu {
  protein: string[];
  vegetarian: string[];
  sides: string[];
}
