import { useState } from 'react';
import './App.css';
import { useWebsites } from './hooks/useWebsites';
import { SiteCard } from './components/SiteCard';
import { AddSiteModal } from './components/AddSiteModal';

function App() {
  const { websites, addWebsite, removeWebsite } = useWebsites();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dashboard</h1>
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          + Add Site
        </button>
      </header>

      <main className="dashboard-grid">
        {websites.map((site) => (
          <SiteCard
            key={site.id}
            site={site}
            onRemove={removeWebsite}
          />
        ))}
      </main>

      <AddSiteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addWebsite}
      />
    </div>
  );
}

export default App;
