import React from 'react';
import { useMenuContext, AppTab } from '../context/MenuContext';
import { Utensils, Calendar, ShoppingCart, Sun, Moon, BookOpen, Printer } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, theme, toggleTheme } = useMenuContext();

  const tabs: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'planner',  label: 'Horario',       icon: <Calendar size={16} /> },
    { id: 'shopping', label: 'Lista de Compras', icon: <ShoppingCart size={16} /> },
    { id: 'catalog',  label: 'Catálogo',       icon: <BookOpen size={16} /> },
    { id: 'print',    label: 'Imprimir',       icon: <Printer size={16} /> },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="brand-logo" onClick={(e) => { e.preventDefault(); setActiveTab('planner'); }}>
          <div className="brand-icon">
            <Utensils size={18} />
          </div>
          <div>
            <span className="brand-name">Minutas Semanales</span>
            <span className="brand-sub">Planificador Bisemanal</span>
          </div>
        </a>

        <nav className="nav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="btn btn-secondary btn-icon"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Modo Oscuro' : 'Modo Claro'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
};
