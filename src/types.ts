export type Category = 'protein' | 'vegetarian' | 'sides'

export interface NutritionFacts {
  servingSize: string
  calories: number
  totalFatG: number
  saturatedFatG: number
  sodiumMg: number
  totalCarbsG: number
  fiberG: number
  sugarG: number
  proteinG: number
}

export interface FoodItem {
  id: string
  name: string
  category: Category
  /** price per person/serving, in USD */
  price: number
  image: string
  description: string
  ingredients: string[]
  nutrition: NutritionFacts
}

/** 0 = Sunday ... 6 = Saturday, matching Date#getDay() */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface CartLine {
  itemId: string
  quantity: number
}

export interface CustomerInfo {
  name: string
  email: string
  phone: string
}

export type PaymentMethod = 'cash' | 'card'

export interface PaymentInfo {
  method: PaymentMethod
  cardholderName?: string
  cardLast4?: string
  cardExpiry?: string
}

export interface InvoiceLine {
  itemId: string
  name: string
  category: Category
  unitPrice: number
  quantity: number
  lineTotal: number
}

export interface Invoice {
  id: string
  placedAt: string
  pickupDate: string
  pickupTime: string
  customer: CustomerInfo
  payment: PaymentInfo
  specialInstructions: string
  lines: InvoiceLine[]
  totalPortions: number
  subtotal: number
}

export interface ContactMessage {
  id: string
  submittedAt: string
  name: string
  email: string
  message: string
}
