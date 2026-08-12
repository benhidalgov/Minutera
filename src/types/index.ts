export type Category = 
  | 'carne' 
  | 'pollo' 
  | 'pescado' 
  | 'legumbre' 
  | 'vegetariano' 
  | 'pasta' 
  | 'sopa';

export type Tag = 
  | 'Rápido' 
  | 'Económico' 
  | 'Saludable' 
  | 'Casero' 
  | 'Alto en Proteína' 
  | 'Bajo en Calorías' 
  | 'Sin Gluten';

export type Difficulty = 'Fácil' | 'Media' | 'Avanzada';

export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';

export type WeekNumber = 1 | 2;

export type BiweeklyDayKey = 
  | 'S1-Lunes' | 'S1-Martes' | 'S1-Miércoles' | 'S1-Jueves' | 'S1-Viernes' | 'S1-Sábado' | 'S1-Domingo'
  | 'S2-Lunes' | 'S2-Martes' | 'S2-Miércoles' | 'S2-Jueves' | 'S2-Viernes' | 'S2-Sábado' | 'S2-Domingo';

export type IngredientCategory = 
  | 'Verduras y Frutas' 
  | 'Carnes y Pescados' 
  | 'Lácteos y Huevos' 
  | 'Abarrotes y Granos' 
  | 'Especias y Aceites' 
  | 'Otros';

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: IngredientCategory;
  estimatedCost?: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: Category;
  tags: Tag[];
  prepTimeMinutes: number;
  difficulty: Difficulty;
  caloriesEstimate: number;
  isFavorite?: boolean;
  imageUrl?: string;
  ingredients: Ingredient[];
  sideDishSuggestion?: string;
  starterSuggestion?: string;
  dessertSuggestion?: string;
  prepTips?: string;
  estimatedCostTotal?: number;
}

export interface DayMealPlan {
  dayKey: BiweeklyDayKey;
  week: WeekNumber;
  day: DayOfWeek;
  dishId: string | null;
  sideDish?: string;
  starter?: string;
  dessert?: string;
  notes?: string;
  prepared?: boolean;
  scheduledTime?: string;
}

export type WeeklyPlan = Record<BiweeklyDayKey, DayMealPlan>;

export type GeneratorOption = 
  | 'balanced' 
  | 'quick' 
  | 'healthy' 
  | 'economic' 
  | 'vegetarian' 
  | 'traditional';

export interface CustomShoppingItem {
  id: string;
  name: string;
  category: IngredientCategory;
  purchased: boolean;
  estimatedCost?: number;
}

export interface SavedWeeklyPlan {
  id: string;
  name: string;
  createdAt: string;
  plan: WeeklyPlan;
  budget?: number;
}
