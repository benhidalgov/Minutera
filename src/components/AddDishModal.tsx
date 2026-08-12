import React, { useState } from 'react';
import { useMenuContext } from '../context/MenuContext';
import { Category, Difficulty, Tag, IngredientCategory } from '../types';
import { X, Plus, Trash2 } from 'lucide-react';

interface AddDishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDishModal: React.FC<AddDishModalProps> = ({ isOpen, onClose }) => {
  const { addDish } = useMenuContext();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('pollo');
  const [prepTimeMinutes, setPrepTimeMinutes] = useState<number>(30);
  const [difficulty, setDifficulty] = useState<Difficulty>('Fácil');
  const [caloriesEstimate, setCaloriesEstimate] = useState<number>(450);
  const [imageUrl, setImageUrl] = useState('');
  const [sideDishSuggestion, setSideDishSuggestion] = useState('');
  const [starterSuggestion, setStarterSuggestion] = useState('');
  const [dessertSuggestion, setDessertSuggestion] = useState('');
  const [prepTips, setPrepTips] = useState('');

  // Dynamic ingredients form state
  const [ingredients, setIngredients] = useState<
    { name: string; amount: number; unit: string; category: IngredientCategory }[]
  >([
    { name: '', amount: 1, unit: 'unid', category: 'Verduras y Frutas' }
  ]);

  if (!isOpen) return null;

  const handleAddIngredientRow = () => {
    setIngredients(prev => [...prev, { name: '', amount: 1, unit: 'unid', category: 'Abarrotes y Granos' }]);
  };

  const handleRemoveIngredientRow = (index: number) => {
    setIngredients(prev => prev.filter((_, i) => i !== index));
  };

  const handleIngredientChange = (index: number, field: string, value: any) => {
    setIngredients(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const formattedIngredients = ingredients
      .filter(ing => ing.name.trim() !== '')
      .map((ing, i) => ({
        id: `new-ing-${Date.now()}-${i}`,
        name: ing.name.trim(),
        amount: Number(ing.amount) || 1,
        unit: ing.unit || 'unid',
        category: ing.category,
      }));

    addDish({
      name,
      description: description || 'Delicioso almuerzo casero.',
      category,
      tags: ['Casero'],
      prepTimeMinutes: Number(prepTimeMinutes) || 30,
      difficulty,
      caloriesEstimate: Number(caloriesEstimate) || 450,
      isFavorite: false,
      imageUrl: imageUrl.trim() || undefined,
      ingredients: formattedIngredients,
      sideDishSuggestion: sideDishSuggestion.trim() || undefined,
      starterSuggestion: starterSuggestion.trim() || undefined,
      dessertSuggestion: dessertSuggestion.trim() || undefined,
      prepTips: prepTips.trim() || undefined,
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <h3>🍳 Agregar Nuevo Plato al Catálogo</h3>
          <button className="btn btn-secondary btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>
                Nombre del Plato *
              </label>
              <input
                type="text"
                className="input"
                placeholder="ej: Guiso de Lentejas con Zapallo"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>
                  Categoría Principal
                </label>
                <select
                  className="select"
                  value={category}
                  onChange={e => setCategory(e.target.value as Category)}
                >
                  <option value="pollo">Pollo 🍗</option>
                  <option value="carne">Carne 🥩</option>
                  <option value="pescado">Pescado 🐟</option>
                  <option value="legumbre">Legumbres 🌱</option>
                  <option value="vegetariano">Vegetariano 🥗</option>
                  <option value="pasta">Pasta 🍝</option>
                  <option value="sopa">Sopa / Caldo 🍲</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>
                  Tiempo de Preparación (min)
                </label>
                <input
                  type="number"
                  className="input"
                  min="5"
                  max="180"
                  value={prepTimeMinutes}
                  onChange={e => setPrepTimeMinutes(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>
                Descripción Corta
              </label>
              <textarea
                className="textarea"
                rows={2}
                placeholder="Breve reseña del sabor o presentación..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>

            {/* Ingredients Section */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                  🛒 Lista de Ingredientes
                </label>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddIngredientRow}>
                  <Plus size={14} /> Añadir Ingrediente
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '180px', overflowY: 'auto' }}>
                {ingredients.map((ing, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr auto', gap: '0.4rem', alignItems: 'center' }}>
                    <input
                      type="text"
                      className="input"
                      style={{ fontSize: '0.85rem' }}
                      placeholder="Ingrediente (ej: Papas)"
                      value={ing.name}
                      onChange={e => handleIngredientChange(idx, 'name', e.target.value)}
                    />
                    <input
                      type="number"
                      className="input"
                      style={{ fontSize: '0.85rem' }}
                      step="0.1"
                      value={ing.amount}
                      onChange={e => handleIngredientChange(idx, 'amount', e.target.value)}
                    />
                    <input
                      type="text"
                      className="input"
                      style={{ fontSize: '0.85rem' }}
                      placeholder="Unidad (kg, g, unid)"
                      value={ing.unit}
                      onChange={e => handleIngredientChange(idx, 'unit', e.target.value)}
                    />
                    <select
                      className="select"
                      style={{ fontSize: '0.82rem' }}
                      value={ing.category}
                      onChange={e => handleIngredientChange(idx, 'category', e.target.value)}
                    >
                      <option value="Verduras y Frutas">Verduras</option>
                      <option value="Carnes y Pescados">Carnes</option>
                      <option value="Lácteos y Huevos">Lácteos/Huevos</option>
                      <option value="Abarrotes y Granos">Abarrotes</option>
                      <option value="Especias y Aceites">Especias</option>
                      <option value="Otros">Otros</option>
                    </select>
                    {ingredients.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-icon"
                        style={{ color: '#c62828' }}
                        onClick={() => handleRemoveIngredientRow(idx)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Side dish & Starter suggestions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Entrada sugerida</label>
                <input
                  type="text"
                  className="input"
                  placeholder="ej: Ensalada a la chilena"
                  value={starterSuggestion}
                  onChange={e => setStarterSuggestion(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Acompañamiento sugerido</label>
                <input
                  type="text"
                  className="input"
                  placeholder="ej: Arroz verde graneado"
                  value={sideDishSuggestion}
                  onChange={e => setSideDishSuggestion(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Guardar Plato
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
