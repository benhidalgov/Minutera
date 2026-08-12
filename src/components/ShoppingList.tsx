import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { calculateShoppingList } from '../utils/shopping';
import { IngredientCategory } from '../types';
import { ShoppingCart, Check, Plus, Trash2, Copy, CheckCircle2, DollarSign, Wallet, AlertTriangle, TrendingUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ShoppingList: React.FC = () => {
  const {
    weeklyPlan,
    dishes,
    customShoppingItems,
    purchasedItemsMap,
    weeklyBudget,
    customCostsMap,
    setWeeklyBudget,
    updateItemCost,
    toggleShoppingItemPurchased,
    addCustomShoppingItem,
    deleteCustomShoppingItem,
    clearPurchasedShoppingItems
  } = useMenuContext();

  const [newItemName, setNewItemName] = useState('');
  const [newItemCost, setNewItemCost] = useState<number | ''>(1500);
  const [newItemCategory, setNewItemCategory] = useState<IngredientCategory>('Abarrotes y Granos');
  const [copied, setCopied] = useState(false);

  const {
    groupedList,
    totalProjectedCost,
    totalSpent,
    totalItemsCount,
    purchasedCount
  } = calculateShoppingList(weeklyPlan, dishes, customShoppingItems, purchasedItemsMap, customCostsMap);

  const categories: IngredientCategory[] = [
    'Verduras y Frutas',
    'Carnes y Pescados',
    'Lácteos y Huevos',
    'Abarrotes y Granos',
    'Especias y Aceites',
    'Otros',
  ];

  const progressPercent = totalItemsCount > 0 ? Math.round((purchasedCount / totalItemsCount) * 100) : 0;
  const remainingBudget = weeklyBudget - totalSpent;
  const isOverBudget = totalSpent > weeklyBudget;

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const cost = typeof newItemCost === 'number' ? newItemCost : 1200;
    addCustomShoppingItem(newItemName.trim(), newItemCategory, cost);
    setNewItemName('');
    setNewItemCost(1500);
  };

  const handleCopyToWhatsApp = () => {
    let text = `*LISTA DE COMPRAS — MINUTAS SEMANALES*\n`;
    text += `Presupuesto: $${weeklyBudget.toLocaleString('es-CL')} | Gastado: $${totalSpent.toLocaleString('es-CL')}\n\n`;

    categories.forEach(cat => {
      const items = groupedList[cat];
      if (items.length > 0) {
        text += `*${cat.toUpperCase()}*\n`;
        items.forEach(item => {
          const checkMark = item.purchased ? '[x]' : '[ ]';
          text += `${checkMark} ${item.name} - ${item.amount} ${item.unit} ($${item.estimatedCost.toLocaleString('es-CL')})\n`;
        });
        text += `\n`;
      }
    });

    text += `_Generado con Minutas Semanales_`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    confetti({ particleCount: 30, spread: 40 });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div>
      <div className="shopping-header">
        <div className="weekly-title-group">
          <h1>Lista de Compras</h1>
          <div className="section-accent-line" />
          <p>Tacha lo que vas comprando y controla exactamente cuánto llevas gastado en la bisemana.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={handleCopyToWhatsApp}>
            {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
            <span>{copied ? '¡Copiado a WhatsApp!' : 'Copiar Lista con Precios'}</span>
          </button>

          {purchasedCount > 0 && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={clearPurchasedShoppingItems}
              title="Limpiar los productos ya tachados"
            >
              <Trash2 size={16} /> Limpiar Tachados ({purchasedCount})
            </button>
          )}
        </div>
      </div>

      {/* Budget & Expense Financial Dashboard */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        {/* Budget Setting Card */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-color)',
            padding: '1.1rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <Wallet size={14} style={{ color: 'var(--gold)' }} /> Presupuesto Bisemanal
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>$</span>
            <input
              type="number"
              className="input"
              style={{ fontWeight: 800, fontSize: '1.15rem', padding: '0.3rem 0.6rem', color: 'var(--primary)' }}
              value={weeklyBudget}
              onChange={e => setWeeklyBudget(Number(e.target.value) || 0)}
              step="1000"
            />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Haz click para ajustar tu meta</span>
        </div>

        {/* Llevo Gastado Card */}
        <div
          style={{
            backgroundColor: isOverBudget ? 'rgba(198, 40, 40, 0.1)' : 'var(--primary-light)',
            borderRadius: 'var(--radius-lg)',
            border: `1.5px solid ${isOverBudget ? '#c62828' : 'var(--primary-border)'}`,
            padding: '1.1rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: isOverBudget ? 'var(--primary)' : 'var(--gold)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {isOverBudget ? <AlertTriangle size={14} /> : <TrendingUp size={14} />} Gastado
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 400, fontFamily: 'Playfair Display, serif', color: isOverBudget ? 'var(--primary)' : 'var(--text-main)' }}>
            ${totalSpent.toLocaleString('es-CL')}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {purchasedCount} de {totalItemsCount} ítems comprados
          </div>
        </div>

        {/* Total Cost Projected Card */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-color)',
            padding: '1.1rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <DollarSign size={14} style={{ color: 'var(--gold)' }} /> Total Proyectado
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 400, fontFamily: 'Playfair Display, serif' }}>
            ${totalProjectedCost.toLocaleString('es-CL')}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Costo total si compras el 100%
          </div>
        </div>

        {/* Budget Balance Remaining Card */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-color)',
            padding: '1.1rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Saldo Disponible
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 400, fontFamily: 'Playfair Display, serif', color: remainingBudget >= 0 ? 'var(--gold)' : 'var(--primary)' }}>
            ${Math.abs(remainingBudget).toLocaleString('es-CL')}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {remainingBudget >= 0 ? 'Dentro del presupuesto' : 'Excedido sobre la meta'}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 700 }}>
          <span>Progreso de Compras</span>
          <span style={{ color: 'var(--primary)' }}>{progressPercent}% completado</span>
        </div>
        <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              backgroundColor: isOverBudget ? '#c62828' : 'var(--primary)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Add Custom To-Do Item Form */}
      <form
        onSubmit={handleAddCustom}
        style={{
          display: 'flex',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          backgroundColor: 'var(--bg-card)',
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}
      >
        <input
          type="text"
          className="input"
          style={{ flexGrow: 1, minWidth: '180px' }}
          placeholder="Añadir producto a la lista (ej: Aceite, Servilletas)..."
          value={newItemName}
          onChange={e => setNewItemName(e.target.value)}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontWeight: 700 }}>$</span>
          <input
            type="number"
            className="input"
            style={{ width: '100px' }}
            placeholder="Precio"
            value={newItemCost}
            onChange={e => setNewItemCost(e.target.value === '' ? '' : Number(e.target.value))}
            step="100"
          />
        </div>
        <select
          className="select"
          style={{ width: 'auto' }}
          value={newItemCategory}
          onChange={e => setNewItemCategory(e.target.value as IngredientCategory)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button type="submit" className="btn btn-secondary">
          <Plus size={16} /> Añadir Ítem To-Do
        </button>
      </form>

      {/* Categorized To-Do List Blocks */}
      {totalItemsCount === 0 ? (
        <div
          style={{
            padding: '3rem 1.5rem',
            textAlign: 'center',
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
          }}
        >
          <ShoppingCart size={40} style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }} />
          <h3>La lista to-do está vacía</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Asigna almuerzos a tu horario semanal o añade productos para empezar a controlar tus compras.
          </p>
        </div>
      ) : (
        categories.map(cat => {
          const items = groupedList[cat];
          if (items.length === 0) return null;

          const catTotal = items.reduce((acc, i) => acc + i.estimatedCost, 0);
          const catSpent = items.filter(i => i.purchased).reduce((acc, i) => acc + i.estimatedCost, 0);

          return (
            <div key={cat} className="shopping-category-block">
              <div className="shopping-cat-title">
                <span>{cat}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Subtotal: ${catTotal.toLocaleString('es-CL')} (Gastado: ${catSpent.toLocaleString('es-CL')})
                </span>
              </div>

              <div className="shopping-items-list">
                {items.map(item => (
                  <div
                    key={item.id}
                    className={`shopping-item-row ${item.purchased ? 'purchased' : ''}`}
                    onClick={() => toggleShoppingItemPurchased(item.id)}
                  >
                    <div className="shopping-item-left">
                      <div className="checkbox-custom">
                        {item.purchased && <Check size={14} />}
                      </div>
                      <div>
                        <span style={{ fontWeight: 600 }}>{item.name}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginLeft: '0.5rem' }}>
                          ({item.amount} {item.unit})
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }} onClick={e => e.stopPropagation()}>
                      <span className="shopping-item-dishes">
                        {item.fromDishes.join(', ')}
                      </span>

                      {/* Inline Editable Cost */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: 'var(--bg-card)', padding: '0.1rem 0.4rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>$</span>
                        <input
                          type="number"
                          style={{
                            width: '75px',
                            border: 'none',
                            background: 'transparent',
                            fontWeight: 600,
                            color: item.purchased ? 'var(--text-muted)' : 'var(--gold)',
                            fontSize: '0.88rem',
                            outline: 'none'
                          }}
                          value={item.estimatedCost}
                          onChange={e => updateItemCost(item.id, Number(e.target.value) || 0)}
                          step="100"
                        />
                      </div>

                      {item.id.startsWith('custom_') && (
                        <button
                          className="btn btn-secondary btn-icon"
                          style={{ padding: '0.2rem', color: '#c62828', border: 'none' }}
                          onClick={e => {
                            e.stopPropagation();
                            deleteCustomShoppingItem(item.id);
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
