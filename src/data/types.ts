export type Category = 'protein' | 'vegetarian' | 'sides'

export interface Nutrition {
  calories: number
  proteinG: number
  carbsG: number
  fatG: number
  fiberG: number
  sodiumMg: number
}

export interface FoodItem {
  id: string
  name: string
  category: Category
  pricePerPerson: number
  image: string
  description: string
  ingredients: string[]
  nutrition: Nutrition
  servingSize: string
}

export type Weekday =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'

export interface DayMenu {
  day: Weekday
  items: FoodItem[]
}
