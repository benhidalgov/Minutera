import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { Category, Dish } from '../types';
import { AddDishModal } from './AddDishModal';
import { Search, Plus, Heart, Utensils, Eye, Trash2, Clock, Flame } from 'lucide-react';

export const CatalogView: React.FC = () => {
  const { dishes, toggleFavoriteDish, setSelectedDishForDetail, deleteDish } = useMenuContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'todos' | 'favoritos'>('todos');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const categories: { id: Category | 'todos' | 'favoritos'; label: string }[] = [
    { id: 'todos', label: 'Todos los Platos' },
    { id: 'favoritos', label: 'Favoritos' },
    { id: 'pollo', label: 'Pollo' },
    { id: 'carne', label: 'Carne' },
    { id: 'pescado', label: 'Pescado' },
    { id: 'legumbre', label: 'Legumbres' },
    { id: 'vegetariano', label: 'Vegetariano' },
    { id: 'pasta', label: 'Pastas' },
    { id: 'sopa', label: 'Sopas' },
  ];

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.ingredients.some(ing => ing.name.toLowerCase().includes(searchTerm.toLowerCase()));

    if (selectedCategory === 'favoritos') return matchesSearch && dish.isFavorite;
    if (selectedCategory !== 'todos') return matchesSearch && dish.category === selectedCategory;
    return matchesSearch;
  });

  return (
    <div>
      <div className="weekly-header">
        <div className="weekly-title-group">
          <h1>Catálogo de Platos</h1>
          <div className="section-accent-line" />
          <p>Gestiona tu biblioteca de recetas y añade nuevos platos personalizados.</p>
        </div>

        <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} /> Agregar Nuevo Plato
        </button>
      </div>

      {/* Toolbar & Filters */}
      <div className="catalog-toolbar">
        <div className="catalog-search-row">
          <div style={{ position: 'relative', flexGrow: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: '38px' }}
              placeholder="Buscar por nombre, descripción o ingrediente (ej: salmón, zapallo)..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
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

      {/* Recipe Cards Grid */}
      <div className="catalog-grid">
        {filteredDishes.length === 0 ? (
          <div
            style={{
              gridColumn: '1 / -1',
              padding: '3.5rem 1.5rem',
              textAlign: 'center',
              backgroundColor: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.85rem'
            }}
          >
            <Utensils size={48} style={{ color: 'var(--primary)', opacity: 0.8 }} />
            <h3 style={{ fontSize: '1.25rem' }}>{dishes.length === 0 ? 'Tu catálogo de platos está vacío' : 'No se encontraron platos'}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '420px' }}>
              {dishes.length === 0 
                ? 'Empieza a armar tu propio recetario agregando tus platos caseros favoritos con sus ingredientes y costos.'
                : 'Intenta cambiar los filtros de búsqueda o agrega un nuevo plato.'}
            </p>
            <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)} style={{ marginTop: '0.5rem' }}>
              <Plus size={18} /> Agregar Mi Primer Plato
            </button>
          </div>
        ) : (
          filteredDishes.map(dish => (
            <div key={dish.id} className="recipe-card">
              <div className="recipe-card-img-wrap">
                {dish.imageUrl ? (
                  <img src={dish.imageUrl} alt={dish.name} className="recipe-card-img" />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-muted)',
                      backgroundColor: 'var(--primary-light)',
                    }}
                  >
                    <Utensils size={36} />
                  </div>
                )}

                <button
                  className="fav-btn"
                  onClick={() => toggleFavoriteDish(dish.id)}
                  title={dish.isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                >
                  <Heart size={16} fill={dish.isFavorite ? '#e65100' : 'none'} color="#e65100" />
                </button>
              </div>

              <div className="recipe-card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span className={`badge badge-${dish.category}`}>{dish.category}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>⏱️ {dish.prepTimeMinutes}m</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>🔥 ~{dish.caloriesEstimate}k</span>
                </div>

                <div className="recipe-title">{dish.name}</div>
                <div className="recipe-desc">{dish.description}</div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.65rem' }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedDishForDetail(dish)}
                  >
                    <Eye size={14} /> Ver Receta
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ color: '#c62828' }}
                    onClick={() => deleteDish(dish.id)}
                    title="Eliminar plato del catálogo"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <AddDishModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};
