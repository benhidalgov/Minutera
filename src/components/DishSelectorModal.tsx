import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { Category, Dish } from '../types';
import { Search, X, Utensils, Check, Plus } from 'lucide-react';

export const DishSelectorModal: React.FC = () => {
  const {
    selectedDayForSelector,
    setSelectedDayForSelector,
    dishes,
    assignDishToDay,
    weeklyPlan,
    updateDayMealDetails
  } = useMenuContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'todos'>('todos');

  if (!selectedDayForSelector) return null;

  const currentPlan = weeklyPlan[selectedDayForSelector];

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: { id: Category | 'todos'; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'pollo', label: 'Pollo 🍗' },
    { id: 'carne', label: 'Carne 🥩' },
    { id: 'pescado', label: 'Pescado 🐟' },
    { id: 'legumbre', label: 'Legumbres 🌱' },
    { id: 'vegetariano', label: 'Vegetariano 🥗' },
    { id: 'pasta', label: 'Pastas 🍝' },
    { id: 'sopa', label: 'Sopas 🍲' },
  ];

  const handleSelectDish = (dish: Dish) => {
    assignDishToDay(selectedDayForSelector, dish.id);
    setSelectedDayForSelector(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedDayForSelector(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Utensils size={20} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.2rem' }}>
              Elegir Almuerzo ({currentPlan ? `Semana ${currentPlan.week} - ${currentPlan.day}` : ''})
            </h3>
          </div>
          <button
            className="btn btn-secondary btn-icon"
            onClick={() => setSelectedDayForSelector(null)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Search & Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="input"
                style={{ paddingLeft: '38px' }}
                placeholder="Buscar plato por nombre o ingrediente..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>

            <div className="catalog-categories">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`cat-filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dishes List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto' }}>
            {filteredDishes.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No se encontraron platos que coincidan con tu búsqueda.
              </div>
            ) : (
              filteredDishes.map(dish => {
                const isSelected = currentPlan.dishId === dish.id;
                return (
                  <div
                    key={dish.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: `1.5px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                      backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onClick={() => handleSelectDish(dish)}
                  >
                    {dish.imageUrl ? (
                      <img
                        src={dish.imageUrl}
                        alt={dish.name}
                        style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '64px',
                          height: '64px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'var(--bg-hover)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-muted)'
                        }}
                      >
                        <Utensils size={24} />
                      </div>
                    )}

                    <div style={{ flexGrow: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                        <span className={`badge badge-${dish.category}`}>{dish.category}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>⏱️ {dish.prepTimeMinutes}m</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>🔥 {dish.caloriesEstimate} kcal</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{dish.name}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', overflow: 'hidden' }}>
                        {dish.description}
                      </div>
                    </div>

                    <div>
                      {isSelected ? (
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Check size={18} style={{ margin: 'auto' }} />
                        </div>
                      ) : (
                        <button className="btn btn-secondary btn-sm">Seleccionar</button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
