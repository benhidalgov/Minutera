import React from 'react';
import { MenuProvider, useMenuContext } from './context/MenuContext';
import { Navbar } from './components/Navbar';
import { WeeklyGrid } from './components/WeeklyGrid';
import { CatalogView } from './components/CatalogView';
import { ShoppingList } from './components/ShoppingList';
import { PrintView } from './components/PrintView';
import { DishSelectorModal } from './components/DishSelectorModal';
import { DishDetailModal } from './components/DishDetailModal';
import './styles/main.css';
import './styles/components.css';

const MainContent: React.FC = () => {
  const { activeTab } = useMenuContext();

  return (
    <main className="app-container" style={{ flexGrow: 1, paddingBottom: '3rem' }}>
      {activeTab === 'planner' && <WeeklyGrid />}
      {activeTab === 'catalog' && <CatalogView />}
      {activeTab === 'shopping' && <ShoppingList />}
      {activeTab === 'print' && <PrintView />}

      {/* Global Modals */}
      <DishSelectorModal />
      <DishDetailModal />
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <MenuProvider>
      <Navbar />
      <MainContent />
      <footer className="no-print" style={{ textAlign: 'center', padding: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <p><strong>Minutas Semanales</strong> — Organiza tus almuerzos con equilibrio y tranquilidad.</p>
      </footer>
    </MenuProvider>
  );
};

export default App;
