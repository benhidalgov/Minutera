import { Dish, WeeklyPlan, IngredientCategory, CustomShoppingItem } from '../types';

export interface AggregatedIngredientItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: IngredientCategory;
  fromDishes: string[];
  purchased: boolean;
  estimatedCost: number;
}

export type GroupedShoppingList = Record<IngredientCategory, AggregatedIngredientItem[]>;

export interface ShoppingBudgetMetrics {
  groupedList: GroupedShoppingList;
  totalProjectedCost: number;
  totalSpent: number;
  totalItemsCount: number;
  purchasedCount: number;
}

export const calculateShoppingList = (
  plan: WeeklyPlan,
  dishes: Dish[],
  customItems: CustomShoppingItem[],
  purchasedMap: Record<string, boolean>,
  customCostsMap: Record<string, number>
): ShoppingBudgetMetrics => {
  const mapKey = (name: string, unit: string) => `${name.toLowerCase().trim()}_${unit.toLowerCase().trim()}`;
  const aggregatedMap: Map<string, AggregatedIngredientItem> = new Map();

  // Aggregate from dishes in weekly plan
  Object.values(plan).forEach(dayPlan => {
    if (!dayPlan.dishId) return;
    const dish = dishes.find(d => d.id === dayPlan.dishId);
    if (!dish) return;

    dish.ingredients.forEach(ing => {
      const key = mapKey(ing.name, ing.unit);
      const isChecked = purchasedMap[key] || false;
      const baseCost = customCostsMap[key] !== undefined ? customCostsMap[key] : (ing.estimatedCost || 800);

      if (aggregatedMap.has(key)) {
        const existing = aggregatedMap.get(key)!;
        existing.amount += ing.amount;
        if (!existing.fromDishes.includes(dish.name)) {
          existing.fromDishes.push(dish.name);
        }
      } else {
        aggregatedMap.set(key, {
          id: key,
          name: ing.name,
          amount: Number(ing.amount.toFixed(1)),
          unit: ing.unit,
          category: ing.category,
          fromDishes: [dish.name],
          purchased: isChecked,
          estimatedCost: baseCost,
        });
      }
    });
  });

  const categories: IngredientCategory[] = [
    'Verduras y Frutas',
    'Carnes y Pescados',
    'Lácteos y Huevos',
    'Abarrotes y Granos',
    'Especias y Aceites',
    'Otros',
  ];

  const groupedList: GroupedShoppingList = categories.reduce((acc, cat) => {
    acc[cat] = [];
    return acc;
  }, {} as GroupedShoppingList);

  let totalProjectedCost = 0;
  let totalSpent = 0;
  let totalItemsCount = 0;
  let purchasedCount = 0;

  // Add aggregated dish ingredients
  aggregatedMap.forEach(item => {
    const cat = item.category || 'Otros';
    if (!groupedList[cat]) groupedList[cat] = [];
    groupedList[cat].push({
      ...item,
      amount: Number(item.amount.toFixed(1))
    });

    totalItemsCount++;
    totalProjectedCost += item.estimatedCost;
    if (item.purchased) {
      purchasedCount++;
      totalSpent += item.estimatedCost;
    }
  });

  // Add custom shopping items
  customItems.forEach(custom => {
    const cat = custom.category || 'Otros';
    if (!groupedList[cat]) groupedList[cat] = [];
    const itemKey = `custom_${custom.id}`;
    const customCost = customCostsMap[itemKey] !== undefined ? customCostsMap[itemKey] : (custom.estimatedCost || 1200);

    groupedList[cat].push({
      id: itemKey,
      name: custom.name,
      amount: 1,
      unit: 'unid',
      category: cat,
      fromDishes: ['Ítem extra'],
      purchased: custom.purchased,
      estimatedCost: customCost,
    });

    totalItemsCount++;
    totalProjectedCost += customCost;
    if (custom.purchased) {
      purchasedCount++;
      totalSpent += customCost;
    }
  });

  // Sort each group alphabetically
  categories.forEach(cat => {
    groupedList[cat].sort((a, b) => a.name.localeCompare(b.name));
  });

  return {
    groupedList,
    totalProjectedCost,
    totalSpent,
    totalItemsCount,
    purchasedCount
  };
};
