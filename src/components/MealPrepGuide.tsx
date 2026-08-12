import React from 'react';
import { useMenuContext } from '../context/MenuContext';
import { ALL_BIWEEKLY_KEYS } from '../utils/storage';
import { ChefHat } from 'lucide-react';

export const MealPrepGuide: React.FC = () => {
  const { weeklyPlan, dishes } = useMenuContext();

  const activePrepTips: { day: string; dishName: string; tip: string }[] = [];

  ALL_BIWEEKLY_KEYS.forEach(key => {
    const plan = weeklyPlan[key];
    if (plan?.dishId) {
      const dish = dishes.find(d => d.id === plan.dishId);
      if (dish && dish.prepTips) {
        activePrepTips.push({
          day: `Semana ${plan.week} - ${plan.day}`,
          dishName: dish.name,
          tip: dish.prepTips
        });
      }
    }
  });

  return (
    <div>
      <div className="weekly-header">
        <div className="weekly-title-group">
          <h1>👩‍🍳 Prep Bisemanal</h1>
        </div>
      </div>
    </div>
  );
};
