import { useState, useEffect } from 'react';

const DEFAULT_SITES = [
  { id: '1', name: 'KissAnime', url: 'http://kissanime.com.ru/kissanime-home.html', isDefault: true },
  { id: '2', name: 'Soap2Day', url: 'https://ww25.soap2day.day/', isDefault: true },
  { id: '3', name: 'Reddit', url: 'https://reddit.com', isDefault: true },
  { id: '4', name: 'X', url: 'https://x.com', isDefault: true },
];

export function useWebsites() {
  const [websites, setWebsites] = useState(() => {
    const saved = localStorage.getItem('my_websites');
    return saved ? JSON.parse(saved) : DEFAULT_SITES;
  });

  useEffect(() => {
    localStorage.setItem('my_websites', JSON.stringify(websites));
  }, [websites]);

  const addWebsite = (name, url) => {
    const newSite = {
      id: Date.now().toString(),
      name,
      url: url.startsWith('http') ? url : `https://${url}`,
      isDefault: false,
    };
    setWebsites([...websites, newSite]);
  };

  const removeWebsite = (id) => {
    setWebsites(websites.filter((site) => site.id !== id));
  };

  return { websites, addWebsite, removeWebsite };
}
