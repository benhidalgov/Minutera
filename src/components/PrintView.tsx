import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { ALL_BIWEEKLY_KEYS } from '../utils/storage';
import { Printer, Save, History, Trash2 } from 'lucide-react';

export const PrintView: React.FC = () => {
  const {
    weeklyPlan,
    dishes,
    savePlanToHistory,
    savedPlans,
    loadPlanFromHistory,
    deletePlanFromHistory
  } = useMenuContext();

  const [planName, setPlanName] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleSaveHistory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName.trim()) return;
    savePlanToHistory(planName.trim());
    setPlanName('');
  };

  return (
    <div>
      <div className="weekly-header no-print">
        <div className="weekly-title-group">
          <h1>Vista Imprimible Bisemanal</h1>
          <div className="section-accent-line" />
          <p>Imprime el horario de 2 semanas completo o guárdalo en el historial.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={18} /> Imprimir 14 Días
          </button>
          <button className="btn btn-secondary" onClick={() => setShowHistory(!showHistory)}>
            <History size={18} /> {showHistory ? 'Ocultar Historial' : 'Historial de Minutas'}
          </button>
        </div>
      </div>

      {/* Save current plan form */}
      <form onSubmit={handleSaveHistory} className="no-print" style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="input"
          style={{ maxWidth: '360px' }}
          placeholder="Nombre para guardar esta minuta bisemanal..."
          value={planName}
          onChange={e => setPlanName(e.target.value)}
        />
        <button type="submit" className="btn btn-secondary">
          <Save size={16} /> Guardar en Historial
        </button>
      </form>

      {/* History Drawer */}
      {showHistory && (
        <div className="no-print" style={{ backgroundColor: 'var(--bg-card)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.85rem', fontFamily: 'Playfair Display, serif', fontWeight: 500 }}>Minutas Guardadas</h3>
          {savedPlans.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No tienes minutas guardadas en el historial aún.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {savedPlans.map(saved => (
                <div
                  key={saved.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-primary)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{saved.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Guardada el {new Date(saved.createdAt).toLocaleDateString('es-ES')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => loadPlanFromHistory(saved.id)}>
                      Cargar Minuta
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ color: '#c62828' }} onClick={() => deletePlanFromHistory(saved.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Printable Sheet */}
      <div className="print-paper">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #2e7d32', paddingBottom: '0.85rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', color: '#2e7d32', margin: 0, fontFamily: 'Playfair Display, serif', fontWeight: 500 }}>HORARIO BISEMANAL DE ALMUERZOS</h1>
            <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Planificación Nutricional & Organización de Casa</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#666' }}>
            <div><strong>Minutas Semanales</strong></div>
            <div>Fecha: ____ / ____ / ________</div>
          </div>
        </div>

        <table className="print-table">
          <thead>
            <tr>
              <th style={{ width: '15%' }}>Semana / Día</th>
              <th style={{ width: '10%' }}>Hora</th>
              <th style={{ width: '38%' }}>Almuerzo Principal</th>
              <th style={{ width: '185%' }}>Entrada / Acompaña / Postre</th>
            </tr>
          </thead>
          <tbody>
            {ALL_BIWEEKLY_KEYS.map((key) => {
              const plan = weeklyPlan[key];
              if (!plan) return null;
              const dish = dishes.find(d => d.id === plan.dishId);
              return (
                <tr key={key}>
                  <td style={{ fontWeight: 700, backgroundColor: plan.week === 1 ? '#f0fdf4' : '#fff7ed' }}>
                    Semana {plan.week} - {plan.day}
                  </td>
                  <td style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    {plan.scheduledTime || '13:30'}
                  </td>
                  <td>
                    {dish ? (
                      <div>
                        <strong style={{ fontSize: '1.05rem', color: '#111827' }}>{dish.name}</strong>
                        <div style={{ fontSize: '0.8rem', color: '#4b5563', marginTop: '2px' }}>
                          🏷️ {dish.category} | ⏱️ {dish.prepTimeMinutes} min | ~{dish.caloriesEstimate} kcal
                        </div>
                      </div>
                    ) : (
                      <em style={{ color: '#9ca3af' }}>No asignado</em>
                    )}
                  </td>
                  <td style={{ fontSize: '0.85rem', color: '#374151' }}>
                    {plan.starter && <div>Entrada: {plan.starter}</div>}
                    {plan.sideDish && <div>Acompaña: {plan.sideDish}</div>}
                    {plan.dessert && <div>Postre: {plan.dessert}</div>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#6b7280', borderTop: '1px solid #e5e7eb', paddingTop: '0.75rem' }}>
          <div>Organizado con Minutas Semanales</div>
          <div>minutassemanales.local</div>
        </div>
      </div>
    </div>
  );
};
