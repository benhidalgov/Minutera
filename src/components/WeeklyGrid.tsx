import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { DayCard } from './DayCard';
import { WEEK_1_KEYS, WEEK_2_KEYS, ALL_BIWEEKLY_KEYS } from '../utils/storage';
import { calculateShoppingList } from '../utils/shopping';
import { Trash2, ShoppingCart, Printer, Wallet } from 'lucide-react';

export const WeeklyGrid: React.FC = () => {
  const {
    weeklyPlan,
    dishes,
    customShoppingItems,
    purchasedItemsMap,
    weeklyBudget,
    customCostsMap,
    clearPlan,
    setActiveTab
  } = useMenuContext();

  const [activeWeekView, setActiveWeekView] = useState<'all' | 'w1' | 'w2'>('all');

  const {
    totalProjectedCost,
    totalSpent,
  } = calculateShoppingList(weeklyPlan, dishes, customShoppingItems, purchasedItemsMap, customCostsMap);

  let assignedDaysCount = 0;
  ALL_BIWEEKLY_KEYS.forEach((key) => {
    const plan = weeklyPlan[key];
    if (plan?.dishId) assignedDaysCount++;
  });

  const remainingBudget = weeklyBudget - totalSpent;

  const displayKeys =
    activeWeekView === 'w1' ? WEEK_1_KEYS : activeWeekView === 'w2' ? WEEK_2_KEYS : ALL_BIWEEKLY_KEYS;

  return (
    <div>
      {/* Header */}
      <div className="weekly-header">
        <div className="weekly-title-group">
          <h1>Horario Bisemanal</h1>
          <div className="section-accent-line" />
          <p>Planificación de almuerzos para 2 semanas — {assignedDaysCount} de 14 días asignados</p>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setActiveTab('shopping')}
          >
            <ShoppingCart size={14} />
            Lista de Compras
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setActiveTab('print')}
          >
            <Printer size={14} />
            Imprimir
          </button>
          <button
            className="btn btn-secondary btn-sm"
            style={{ color: 'var(--primary)' }}
            onClick={clearPlan}
          >
            <Trash2 size={14} />
            Limpiar
          </button>
        </div>
      </div>

      {/* Control bar */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '0.9rem 1.25rem',
        marginBottom: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {/* Week selector */}
        <div className="week-view-toggle">
          {(['all', 'w1', 'w2'] as const).map(v => (
            <button
              key={v}
              className={`week-view-btn ${activeWeekView === v ? 'active' : ''}`}
              onClick={() => setActiveWeekView(v)}
            >
              {v === 'all' ? '14 Días' : v === 'w1' ? 'Semana 1' : 'Semana 2'}
            </button>
          ))}
        </div>

        {/* Budget indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Wallet size={15} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
              Presupuesto
            </span>
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>
              ${weeklyBudget.toLocaleString('es-CL')}
            </span>
          </div>

          <div style={{ width: '1px', height: '18px', background: 'var(--border-color)' }} />

          <div style={{ fontSize: '0.8rem', letterSpacing: '0.04em' }}>
            <span style={{ color: 'var(--text-muted)' }}>Gastado </span>
            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
              ${totalSpent.toLocaleString('es-CL')}
            </span>
          </div>

          <div style={{ width: '1px', height: '18px', background: 'var(--border-color)' }} />

          <div style={{ fontSize: '0.8rem', letterSpacing: '0.04em' }}>
            <span style={{ color: 'var(--text-muted)' }}>Disponible </span>
            <span style={{
              fontWeight: 600,
              color: remainingBudget >= 0 ? 'var(--gold)' : 'var(--primary)'
            }}>
              ${Math.abs(remainingBudget).toLocaleString('es-CL')}
              {remainingBudget < 0 ? ' excedido' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Day grid — grouped by week when showing all */}
      {activeWeekView === 'all' ? (
        <>
          <div className="week-section-label">Semana 1</div>
          <div className="grid-days" style={{ marginBottom: '2rem' }}>
            {WEEK_1_KEYS.map((key) => (
              <DayCard key={key} dayKey={key} dayPlan={weeklyPlan[key]} />
            ))}
          </div>

          <div className="week-section-label">Semana 2</div>
          <div className="grid-days">
            {WEEK_2_KEYS.map((key) => (
              <DayCard key={key} dayKey={key} dayPlan={weeklyPlan[key]} />
            ))}
          </div>
        </>
      ) : (
        <div className="grid-days">
          {displayKeys.map((key) => (
            <DayCard key={key} dayKey={key} dayPlan={weeklyPlan[key]} />
          ))}
        </div>
      )}
    </div>
  );
};
