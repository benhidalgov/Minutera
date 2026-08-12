import { WeeklyPlan, Dish, CustomShoppingItem, SavedWeeklyPlan, DayOfWeek, BiweeklyDayKey, WeekNumber } from '../types';
import { INITIAL_DISHES } from '../data/initialDishes';

const PLAN_STORAGE_KEY = 'minutas_active_biweekly_plan_v3';
const DISHES_STORAGE_KEY = 'minutas_dishes_catalog_v3';
const SHOPPING_EXTRA_KEY = 'minutas_shopping_extras_v3';
const SAVED_PLANS_KEY = 'minutas_saved_history_v3';
const THEME_KEY = 'minutas_app_theme';
const BUDGET_KEY = 'minutas_weekly_budget_v3';
const COSTS_KEY = 'minutas_item_custom_costs_v3';

export const DAYS_OF_WEEK: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const WEEK_1_KEYS: BiweeklyDayKey[] = [
  'S1-Lunes', 'S1-Martes', 'S1-Miércoles', 'S1-Jueves', 'S1-Viernes', 'S1-Sábado', 'S1-Domingo'
];

export const WEEK_2_KEYS: BiweeklyDayKey[] = [
  'S2-Lunes', 'S2-Martes', 'S2-Miércoles', 'S2-Jueves', 'S2-Viernes', 'S2-Sábado', 'S2-Domingo'
];

export const ALL_BIWEEKLY_KEYS: BiweeklyDayKey[] = [...WEEK_1_KEYS, ...WEEK_2_KEYS];

export const parseDayKey = (key: BiweeklyDayKey): { week: WeekNumber; day: DayOfWeek } => {
  const isWeek1 = key.startsWith('S1-');
  const dayName = key.replace(/^S[12]-/, '') as DayOfWeek;
  return {
    week: isWeek1 ? 1 : 2,
    day: dayName
  };
};

export const createEmptyWeeklyPlan = (): WeeklyPlan => {
  return ALL_BIWEEKLY_KEYS.reduce((acc, key) => {
    const { week, day } = parseDayKey(key);
    acc[key] = {
      dayKey: key,
      week,
      day,
      dishId: null,
      sideDish: '',
      starter: '',
      dessert: '',
      notes: '',
      prepared: false,
      scheduledTime: '13:30',
    };
    return acc;
  }, {} as WeeklyPlan);
};

export const createSampleWeeklyPlan = (dishes: Dish[]): WeeklyPlan => {
  if (!dishes || dishes.length === 0) {
    return createEmptyWeeklyPlan();
  }

  const newPlan = createEmptyWeeklyPlan();
  ALL_BIWEEKLY_KEYS.forEach((key, index) => {
    const dish = dishes[index % dishes.length];
    if (dish) {
      newPlan[key].dishId = dish.id;
      newPlan[key].sideDish = dish.sideDishSuggestion || '';
      newPlan[key].starter = dish.starterSuggestion || '';
      newPlan[key].dessert = dish.dessertSuggestion || '';
    }
  });
  return newPlan;
};

export const getStoredPlan = (dishes: Dish[]): WeeklyPlan => {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return createSampleWeeklyPlan(dishes);
    return JSON.parse(raw);
  } catch (err) {
    return createSampleWeeklyPlan(dishes);
  }
};

export const saveStoredPlan = (plan: WeeklyPlan) => {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
  } catch (err) {}
};

export const getStoredDishes = (): Dish[] => {
  try {
    const raw = localStorage.getItem(DISHES_STORAGE_KEY);
    if (!raw) return INITIAL_DISHES;
    return JSON.parse(raw);
  } catch (err) {
    return INITIAL_DISHES;
  }
};

export const saveStoredDishes = (dishes: Dish[]) => {
  try {
    localStorage.setItem(DISHES_STORAGE_KEY, JSON.stringify(dishes));
  } catch (err) {}
};

export const getStoredShoppingExtras = (): CustomShoppingItem[] => {
  try {
    const raw = localStorage.getItem(SHOPPING_EXTRA_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
};

export const saveStoredShoppingExtras = (items: CustomShoppingItem[]) => {
  try {
    localStorage.setItem(SHOPPING_EXTRA_KEY, JSON.stringify(items));
  } catch (err) {}
};

export const getStoredSavedPlans = (): SavedWeeklyPlan[] => {
  try {
    const raw = localStorage.getItem(SAVED_PLANS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
};

export const saveStoredSavedPlans = (history: SavedWeeklyPlan[]) => {
  try {
    localStorage.setItem(SAVED_PLANS_KEY, JSON.stringify(history));
  } catch (err) {}
};

export const getStoredTheme = (): 'light' | 'dark' => {
  return (localStorage.getItem(THEME_KEY) as 'light' | 'dark') || 'light';
};

export const saveStoredTheme = (theme: 'light' | 'dark') => {
  localStorage.setItem(THEME_KEY, theme);
};

export const getStoredBudget = (): number => {
  const raw = localStorage.getItem(BUDGET_KEY);
  return raw ? Number(raw) : 90000;
};

export const saveStoredBudget = (budget: number) => {
  localStorage.setItem(BUDGET_KEY, budget.toString());
};

export const getStoredCustomCosts = (): Record<string, number> => {
  try {
    const raw = localStorage.getItem(COSTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
};

export const saveStoredCustomCosts = (map: Record<string, number>) => {
  localStorage.setItem(COSTS_KEY, JSON.stringify(map));
};
