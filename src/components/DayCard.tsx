import React, { useState } from 'react';
import { DayMealPlan, BiweeklyDayKey } from '../types';
import { useMenuContext } from '../context/MenuContext';
import { Utensils, CheckCircle2, Circle, RefreshCw, Eye, Plus, Clock } from 'lucide-react';

interface DayCardProps {
  dayPlan: DayMealPlan;
  dayKey: BiweeklyDayKey;
}

export const DayCard: React.FC<DayCardProps> = ({ dayPlan, dayKey }) => {
  const {
    dishes,
    setSelectedDayForSelector,
    setSelectedDishForDetail,
    toggleDayPrepared,
    assignDishToDay,
    updateDayMealDetails
  } = useMenuContext();

  const [isEditingTime, setIsEditingTime] = useState(false);

  const assignedDish = dishes.find(d => d.id === dayPlan.dishId);

  const dayDishCost = assignedDish
    ? assignedDish.ingredients.reduce((acc, i) => acc + (i.estimatedCost || 800), 0)
    : 0;

  return (
    <div className={`day-card ${dayPlan?.prepared ? 'prepared' : ''}`}>
      <div className="day-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span className={`week-badge ${dayPlan.week === 1 ? 's1' : 's2'}`}>
            S{dayPlan.week}
          </span>
          <span className="day-name">{dayPlan.day}</span>

          {/* Scheduled time */}
          {isEditingTime ? (
            <input
              type="time"
              className="input"
              style={{ width: '82px', padding: '0.1rem 0.3rem', fontSize: '0.78rem' }}
              value={dayPlan.scheduledTime || '13:30'}
              onChange={e => updateDayMealDetails(dayKey, { scheduledTime: e.target.value })}
              onBlur={() => setIsEditingTime(false)}
              autoFocus
            />
          ) : (
            <button
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.15rem 0.45rem', fontSize: '0.72rem', gap: '0.25rem' }}
              onClick={() => setIsEditingTime(true)}
              title="Cambiar hora"
            >
              <Clock size={11} />
              {dayPlan.scheduledTime || '13:30'}
            </button>
          )}
        </div>

        <button
          className="btn btn-secondary btn-sm"
          style={{ padding: '0.2rem 0.55rem', border: 'none' }}
          onClick={() => toggleDayPrepared(dayKey)}
          title={dayPlan?.prepared ? 'Marcar como pendiente' : 'Marcar como preparado'}
        >
          {dayPlan?.prepared ? (
            <span className="prepared-badge" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle2 size={12} /> Listo
            </span>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <Circle size={13} /> Pendiente
            </span>
          )}
        </button>
      </div>

      <div className="day-meal-content">
        {!assignedDish ? (
          <div className="empty-dish-placeholder" onClick={() => setSelectedDayForSelector(dayKey)}>
            <Plus size={24} style={{ opacity: 0.5 }} />
            <span style={{ fontWeight: 500, fontSize: '0.88rem', letterSpacing: '0.02em' }}>Programar almuerzo</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Seleccionar plato</span>
          </div>
        ) : (
          <>
            <div className="assigned-dish-banner">
              {assignedDish.imageUrl ? (
                <img
                  src={assignedDish.imageUrl}
                  alt={assignedDish.name}
                  className="assigned-dish-img"
                />
              ) : (
                <div
                  className="assigned-dish-img"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    border: '1px solid var(--primary-border)',
                  }}
                >
                  <Utensils size={24} />
                </div>
              )}

              <div className="assigned-dish-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className={`badge badge-${assignedDish.category}`}>
                    {assignedDish.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
                    {assignedDish.prepTimeMinutes} min
                  </span>
                </div>
                <div className="assigned-dish-title">{assignedDish.name}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>{assignedDish.caloriesEstimate} kcal</span>
                  <span style={{ fontWeight: 600, color: 'var(--gold)' }}>
                    ~${dayDishCost.toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>

            {(dayPlan.starter || dayPlan.sideDish || dayPlan.dessert) && (
              <div className="sub-items-group">
                {dayPlan.starter && (
                  <div className="sub-item-row">
                    <span className="sub-item-label">Entrada</span>
                    <span className="sub-item-value">{dayPlan.starter}</span>
                  </div>
                )}
                {dayPlan.sideDish && (
                  <div className="sub-item-row">
                    <span className="sub-item-label">Acompaña</span>
                    <span className="sub-item-value">{dayPlan.sideDish}</span>
                  </div>
                )}
                {dayPlan.dessert && (
                  <div className="sub-item-row">
                    <span className="sub-item-label">Postre</span>
                    <span className="sub-item-value">{dayPlan.dessert}</span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="day-card-actions">
        {assignedDish ? (
          <>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setSelectedDishForDetail(assignedDish)}
              title="Ver receta completa"
            >
              <Eye size={13} /> Receta
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setSelectedDayForSelector(dayKey)}
              title="Cambiar plato"
            >
              <RefreshCw size={13} /> Cambiar
            </button>
            <button
              className="btn btn-secondary btn-sm"
              style={{ color: 'var(--primary)' }}
              onClick={() => assignDishToDay(dayKey, null)}
              title="Quitar almuerzo"
            >
              Quitar
            </button>
          </>
        ) : (
          <button
            className="btn btn-primary btn-sm"
            style={{ width: '100%' }}
            onClick={() => setSelectedDayForSelector(dayKey)}
          >
            <Plus size={14} /> Asignar Almuerzo
          </button>
        )}
      </div>
    </div>
  );
};
