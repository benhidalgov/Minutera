import React from 'react';
import { useMenuContext } from '../context/MenuContext';
import { X, Heart, Clock, Gauge, Flame, CheckCircle2, Lightbulb, Utensils } from 'lucide-react';

export const DishDetailModal: React.FC = () => {
  const { selectedDishForDetail, setSelectedDishForDetail, toggleFavoriteDish } = useMenuContext();

  if (!selectedDishForDetail) return null;

  const dish = selectedDishForDetail;

  return (
    <div className="modal-overlay" onClick={() => setSelectedDishForDetail(null)}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '680px' }}>
        {/* Header with image */}
        <div style={{ position: 'relative', height: '220px', backgroundColor: 'var(--bg-hover)' }}>
          {dish.imageUrl ? (
            <img
              src={dish.imageUrl}
              alt={dish.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Utensils size={48} />
            </div>
          )}

          <button
            className="btn btn-secondary btn-icon"
            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255, 255, 255, 0.9)' }}
            onClick={() => setSelectedDishForDetail(null)}
          >
            <X size={18} />
          </button>

          <button
            className="fav-btn"
            style={{ position: 'absolute', top: '1rem', right: '4rem' }}
            onClick={() => toggleFavoriteDish(dish.id)}
            title={dish.isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            <Heart size={18} fill={dish.isFavorite ? '#e65100' : 'none'} color="#e65100" />
          </button>
        </div>

        <div className="modal-body" style={{ gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <span className={`badge badge-${dish.category}`}>{dish.category}</span>
              {dish.tags.map(tag => (
                <span key={tag} className="badge badge-tag">{tag}</span>
              ))}
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{dish.name}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
              {dish.description}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              backgroundColor: 'var(--bg-primary)',
              padding: '0.85rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Tiempo Prep</div>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Clock size={15} style={{ color: 'var(--primary)' }} /> {dish.prepTimeMinutes} min
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Dificultad</div>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Gauge size={15} style={{ color: 'var(--accent-amber)' }} /> {dish.difficulty}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Calorías Aprox</div>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Flame size={15} style={{ color: 'var(--accent-rose)' }} /> ~{dish.caloriesEstimate} kcal
              </div>
            </div>
          </div>

          {/* Ingredients List */}
          <div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🛒 Ingredientes Necesarios ({dish.ingredients.length})
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.5rem' }}>
              {dish.ingredients.map(ing => (
                <div
                  key={ing.id}
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    padding: '0.5rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontWeight: 500 }}>{ing.name}</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                    {ing.amount} {ing.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions Box */}
          <div
            style={{
              backgroundColor: 'var(--primary-light)',
              border: '1px solid var(--primary-border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              fontSize: '0.88rem',
            }}
          >
            <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '0.2rem' }}>
              ✨ Sugerencia de Menú Completo:
            </div>
            {dish.starterSuggestion && <div>🥗 <strong>Entrada:</strong> {dish.starterSuggestion}</div>}
            {dish.sideDishSuggestion && <div>🍚 <strong>Acompañamiento:</strong> {dish.sideDishSuggestion}</div>}
            {dish.dessertSuggestion && <div>🍎 <strong>Postre:</strong> {dish.dessertSuggestion}</div>}
          </div>

          {/* Meal Prep Tip */}
          {dish.prepTips && (
            <div
              style={{
                backgroundColor: 'var(--accent-amber-light)',
                border: '1px solid #ffcc80',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem 1rem',
                fontSize: '0.88rem',
                color: 'var(--text-main)',
                display: 'flex',
                gap: '0.6rem',
                alignItems: 'flex-start',
              }}
            >
              <Lightbulb size={20} style={{ color: '#e65100', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Consejo de Organización:</strong> {dish.prepTips}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setSelectedDishForDetail(null)}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
