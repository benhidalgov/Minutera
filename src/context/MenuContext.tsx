import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  WeeklyPlan,
  Dish,
  CustomShoppingItem,
  SavedWeeklyPlan,
  DayOfWeek,
  BiweeklyDayKey,
  GeneratorOption,
  DayMealPlan,
  IngredientCategory
} from '../types';
import {
  getStoredPlan,
  saveStoredPlan,
  getStoredDishes,
  saveStoredDishes,
  getStoredShoppingExtras,
  saveStoredShoppingExtras,
  getStoredSavedPlans,
  saveStoredSavedPlans,
  getStoredTheme,
  saveStoredTheme,
  getStoredBudget,
  saveStoredBudget,
  getStoredCustomCosts,
  saveStoredCustomCosts,
  createEmptyWeeklyPlan,
  ALL_BIWEEKLY_KEYS
} from '../utils/storage';
import { generateWeeklyMenu } from '../utils/generator';
import confetti from 'canvas-confetti';

export type AppTab = 'planner' | 'catalog' | 'shopping' | 'print';

interface MenuContextType {
  weeklyPlan: WeeklyPlan;
  dishes: Dish[];
  customShoppingItems: CustomShoppingItem[];
  savedPlans: SavedWeeklyPlan[];
  purchasedItemsMap: Record<string, boolean>;
  theme: 'light' | 'dark';
  activeTab: AppTab;
  selectedDishForDetail: Dish | null;
  selectedDayForSelector: BiweeklyDayKey | null;
  isGeneratorOpen: boolean;

  // Budgeting & Expenses
  weeklyBudget: number;
  customCostsMap: Record<string, number>;
  setWeeklyBudget: (budget: number) => void;
  updateItemCost: (id: string, cost: number) => void;

  // Actions
  setActiveTab: (tab: AppTab) => void;
  setSelectedDishForDetail: (dish: Dish | null) => void;
  setSelectedDayForSelector: (dayKey: BiweeklyDayKey | null) => void;
  setIsGeneratorOpen: (open: boolean) => void;

  assignDishToDay: (dayKey: BiweeklyDayKey, dishId: string | null) => void;
  updateDayMealDetails: (dayKey: BiweeklyDayKey, details: Partial<DayMealPlan>) => void;
  toggleDayPrepared: (dayKey: BiweeklyDayKey) => void;
  clearPlan: () => void;
  generatePlan: (option: GeneratorOption) => void;

  addDish: (dishData: Omit<Dish, 'id'>) => void;
  updateDish: (dish: Dish) => void;
  deleteDish: (dishId: string) => void;
  toggleFavoriteDish: (dishId: string) => void;

  addCustomShoppingItem: (name: string, category: IngredientCategory, estimatedCost?: number) => void;
  toggleShoppingItemPurchased: (id: string) => void;
  deleteCustomShoppingItem: (id: string) => void;
  clearPurchasedShoppingItems: () => void;

  savePlanToHistory: (name: string) => void;
  loadPlanFromHistory: (planId: string) => void;
  deletePlanFromHistory: (planId: string) => void;

  toggleTheme: () => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dishes, setDishes] = useState<Dish[]>(getStoredDishes);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(() => getStoredPlan(dishes));
  const [customShoppingItems, setCustomShoppingItems] = useState<CustomShoppingItem[]>(getStoredShoppingExtras);
  const [savedPlans, setSavedPlans] = useState<SavedWeeklyPlan[]>(getStoredSavedPlans);
  const [purchasedItemsMap, setPurchasedItemsMap] = useState<Record<string, boolean>>({});
  const [theme, setTheme] = useState<'light' | 'dark'>(getStoredTheme);

  // Budget & Costs State
  const [weeklyBudget, setWeeklyBudgetState] = useState<number>(getStoredBudget);
  const [customCostsMap, setCustomCostsMap] = useState<Record<string, number>>(getStoredCustomCosts);

  const [activeTab, setActiveTab] = useState<AppTab>('planner');
  const [selectedDishForDetail, setSelectedDishForDetail] = useState<Dish | null>(null);
  const [selectedDayForSelector, setSelectedDayForSelector] = useState<BiweeklyDayKey | null>(null);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState<boolean>(false);

  // Sync to storage on state changes
  useEffect(() => { saveStoredPlan(weeklyPlan); }, [weeklyPlan]);
  useEffect(() => { saveStoredDishes(dishes); }, [dishes]);
  useEffect(() => { saveStoredShoppingExtras(customShoppingItems); }, [customShoppingItems]);
  useEffect(() => { saveStoredSavedPlans(savedPlans); }, [savedPlans]);
  useEffect(() => { saveStoredBudget(weeklyBudget); }, [weeklyBudget]);
  useEffect(() => { saveStoredCustomCosts(customCostsMap); }, [customCostsMap]);
  useEffect(() => {
    saveStoredTheme(theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const setWeeklyBudget = (budget: number) => {
    setWeeklyBudgetState(budget);
  };

  const updateItemCost = (id: string, cost: number) => {
    setCustomCostsMap(prev => ({
      ...prev,
      [id]: Math.max(0, cost)
    }));
  };

  const assignDishToDay = (dayKey: BiweeklyDayKey, dishId: string | null) => {
    setWeeklyPlan(prev => {
      const selectedDish = dishes.find(d => d.id === dishId);
      const current = prev[dayKey] || {};
      return {
        ...prev,
        [dayKey]: {
          ...current,
          dishId,
          sideDish: selectedDish ? (selectedDish.sideDishSuggestion || current.sideDish || '') : '',
          starter: selectedDish ? (selectedDish.starterSuggestion || current.starter || '') : '',
          dessert: selectedDish ? (selectedDish.dessertSuggestion || current.dessert || '') : '',
        }
      };
    });
  };

  const updateDayMealDetails = (dayKey: BiweeklyDayKey, details: Partial<DayMealPlan>) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [dayKey]: {
        ...prev[dayKey],
        ...details,
      }
    }));
  };

  const toggleDayPrepared = (dayKey: BiweeklyDayKey) => {
    setWeeklyPlan(prev => {
      const current = prev[dayKey]?.prepared;
      if (!current) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
      return {
        ...prev,
        [dayKey]: {
          ...prev[dayKey],
          prepared: !current
        }
      };
    });
  };

  const clearPlan = () => {
    setWeeklyPlan(createEmptyWeeklyPlan());
  };

  const generatePlan = (option: GeneratorOption) => {
    const newPlan = generateWeeklyMenu(dishes, option);
    setWeeklyPlan(newPlan);
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
  };

  const addDish = (dishData: Omit<Dish, 'id'>) => {
    const newDish: Dish = {
      ...dishData,
      id: `dish-${Date.now()}`
    };
    setDishes(prev => [newDish, ...prev]);
  };

  const updateDish = (updatedDish: Dish) => {
    setDishes(prev => prev.map(d => (d.id === updatedDish.id ? updatedDish : d)));
  };

  const deleteDish = (dishId: string) => {
    setDishes(prev => prev.filter(d => d.id !== dishId));
    setWeeklyPlan(prev => {
      const updated = { ...prev };
      ALL_BIWEEKLY_KEYS.forEach(key => {
        if (updated[key]?.dishId === dishId) {
          updated[key].dishId = null;
        }
      });
      return updated;
    });
  };

  const toggleFavoriteDish = (dishId: string) => {
    setDishes(prev =>
      prev.map(d => (d.id === dishId ? { ...d, isFavorite: !d.isFavorite } : d))
    );
  };

  const addCustomShoppingItem = (name: string, category: IngredientCategory, estimatedCost?: number) => {
    const newItem: CustomShoppingItem = {
      id: `custom-${Date.now()}`,
      name,
      category,
      purchased: false,
      estimatedCost: estimatedCost || 1200
    };
    setCustomShoppingItems(prev => [newItem, ...prev]);
  };

  const toggleShoppingItemPurchased = (id: string) => {
    if (id.startsWith('custom_')) {
      const realId = id.replace('custom_', '');
      setCustomShoppingItems(prev =>
        prev.map(item => item.id === realId ? { ...item, purchased: !item.purchased } : item)
      );
    } else {
      setPurchasedItemsMap(prev => ({
        ...prev,
        [id]: !prev[id]
      }));
    }
  };

  const deleteCustomShoppingItem = (id: string) => {
    const realId = id.startsWith('custom_') ? id.replace('custom_', '') : id;
    setCustomShoppingItems(prev => prev.filter(item => item.id !== realId));
  };

  const clearPurchasedShoppingItems = () => {
    setPurchasedItemsMap({});
    setCustomShoppingItems(prev => prev.filter(i => !i.purchased));
  };

  const savePlanToHistory = (name: string) => {
    const newSaved: SavedWeeklyPlan = {
      id: `plan-${Date.now()}`,
      name: name || `Minuta Bisemanal del ${new Date().toLocaleDateString('es-ES')}`,
      createdAt: new Date().toISOString(),
      plan: { ...weeklyPlan },
      budget: weeklyBudget
    };
    setSavedPlans(prev => [newSaved, ...prev]);
    confetti({ particleCount: 40, spread: 50 });
  };

  const loadPlanFromHistory = (planId: string) => {
    const target = savedPlans.find(p => p.id === planId);
    if (target) {
      setWeeklyPlan(target.plan);
      if (target.budget) setWeeklyBudget(target.budget);
    }
  };

  const deletePlanFromHistory = (planId: string) => {
    setSavedPlans(prev => prev.filter(p => p.id !== planId));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <MenuContext.Provider
      value={{
        weeklyPlan,
        dishes,
        customShoppingItems,
        savedPlans,
        purchasedItemsMap,
        theme,
        activeTab,
        selectedDishForDetail,
        selectedDayForSelector,
        isGeneratorOpen,

        weeklyBudget,
        customCostsMap,
        setWeeklyBudget,
        updateItemCost,

        setActiveTab,
        setSelectedDishForDetail,
        setSelectedDayForSelector,
        setIsGeneratorOpen,

        assignDishToDay,
        updateDayMealDetails,
        toggleDayPrepared,
        clearPlan,
        generatePlan,

        addDish,
        updateDish,
        deleteDish,
        toggleFavoriteDish,

        addCustomShoppingItem,
        toggleShoppingItemPurchased,
        deleteCustomShoppingItem,
        clearPurchasedShoppingItems,

        savePlanToHistory,
        loadPlanFromHistory,
        deletePlanFromHistory,

        toggleTheme,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenuContext = () => {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenuContext must be used within a MenuProvider');
  return ctx;
};
