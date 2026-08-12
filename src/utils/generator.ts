import { Dish, GeneratorOption, WeeklyPlan, BiweeklyDayKey } from '../types';
import { ALL_BIWEEKLY_KEYS, parseDayKey } from './storage';

export const generateWeeklyMenu = (
  dishes: Dish[],
  option: GeneratorOption
): WeeklyPlan => {
  if (dishes.length === 0) {
    throw new Error('No hay platos disponibles en el catálogo.');
  }

  let available = [...dishes];

  if (option === 'quick') {
    available = dishes.filter(d => d.prepTimeMinutes <= 30 || d.tags.includes('Rápido'));
    if (available.length < 5) available = [...dishes];
  } else if (option === 'healthy') {
    available = dishes.filter(d => d.tags.includes('Saludable') || d.tags.includes('Bajo en Calorías') || d.category === 'pescado' || d.category === 'legumbre' || d.category === 'vegetariano');
    if (available.length < 5) available = [...dishes];
  } else if (option === 'economic') {
    available = dishes.filter(d => d.tags.includes('Económico'));
    if (available.length < 5) available = [...dishes];
  } else if (option === 'vegetarian') {
    available = dishes.filter(d => d.category === 'vegetariano' || d.category === 'legumbre');
    if (available.length < 5) available = [...dishes];
  } else if (option === 'traditional') {
    available = dishes.filter(d => d.tags.includes('Casero') || d.category === 'sopa');
    if (available.length < 5) available = [...dishes];
  }

  const shuffle = <T>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const newPlan = {} as WeeklyPlan;
  const chosenDishIds: string[] = [];
  let previousCategory = '';

  ALL_BIWEEKLY_KEYS.forEach((key: BiweeklyDayKey) => {
    const { week, day } = parseDayKey(key);
    let pool = shuffle(available).filter(d => !chosenDishIds.includes(d.id));

    let candidate = pool.find(d => d.category !== previousCategory);
    if (!candidate && pool.length > 0) {
      candidate = pool[0];
    }
    if (!candidate) {
      const fallbackPool = shuffle(available);
      candidate = fallbackPool.find(d => d.category !== previousCategory) || fallbackPool[0];
    }

    if (candidate) {
      chosenDishIds.push(candidate.id);
      previousCategory = candidate.category;

      newPlan[key] = {
        dayKey: key,
        week,
        day,
        dishId: candidate.id,
        sideDish: candidate.sideDishSuggestion || '',
        starter: candidate.starterSuggestion || '',
        dessert: candidate.dessertSuggestion || '',
        notes: '',
        prepared: false,
        scheduledTime: '13:30',
      };
    } else {
      newPlan[key] = {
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
    }
  });

  return newPlan;
};
