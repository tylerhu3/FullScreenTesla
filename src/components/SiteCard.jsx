import React from 'react';

export function SiteCard({ site, onRemove }) {
    const getFavicon = (url) => {
        try {
            const domain = new URL(url).hostname;
            return `https://s2.googleusercontent.com/s2/favicons?domain=${domain}&sz=64`;
        } catch (e) {
            return '';
        }
    };

    return (
        <div className="site-card-container">
            <a href={site.url} className="site-card">
                <div className="icon-wrapper">
                    <img
                        src={getFavicon(site.url)}
                        alt={`${site.name} icon`}
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                </div>
                <span className="site-name">{site.name}</span>
            </a>
            <button
                className="redirect-btn"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const targetUrl = site.url.startsWith('http') ? site.url : `https://${site.url}`;
                    window.location.href = `https://www.youtube.com/redirect?q=${encodeURIComponent(targetUrl)}`;
                }}
                title="Open via YouTube Redirect"
            >
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                </svg>
            </button>
            {!site.isDefault && (
                <button
                    className="remove-btn"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onRemove(site.id);
                    }}
                    title="Remove"
                >
                    &times;
                </button>
            )}
        </div>
    );
}
