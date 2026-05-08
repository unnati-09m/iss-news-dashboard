import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpDown, Search, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';
import { useState } from 'react';

function NewsCard({ article, index }) {
  const date = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <motion.a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="news-card block rounded-2xl overflow-hidden transition-all cursor-pointer"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', textDecoration: 'none' }}
    >
      {article.image ? (
        <div className="relative w-full overflow-hidden" style={{ height: '160px' }}>
          <img src={article.image} alt={article.title} className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
        </div>
      ) : (
        <div className="w-full flex items-center justify-center"
          style={{ height: '100px', background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))' }}>
          <TrendingUp size={32} style={{ color: 'var(--accent)', opacity: 0.5 }} />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.3)' }}>
            {article.source?.name || 'Space News'}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{date}</span>
        </div>
        <h3 className="font-semibold text-sm mb-2 leading-snug line-clamp-2"
          style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
          {article.title}
        </h3>
        {article.description && (
          <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
            {article.description}
          </p>
        )}
        <div className="flex items-center gap-1 mt-3" style={{ color: '#6366f1' }}>
          <span className="text-xs font-medium">Read more</span>
          <ExternalLink size={11} />
        </div>
      </div>
    </motion.a>
  );
}

export default function NewsSection({ articles, loading, error, searchQuery, setSearchQuery, sortBy, setSortBy, search, totalCount }) {
  const [localSearch, setLocalSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    search(localSearch || 'space NASA ISS');
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3" style={{ color: 'var(--text-secondary)' }}>
        <AlertCircle size={36} style={{ color: 'var(--danger)' }} />
        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Failed to load news</p>
        <p className="text-sm text-center max-w-xs">{error}</p>
        <p className="text-xs opacity-70">Make sure VITE_NEWS_API_KEY is set in .env</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-xl"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <Search size={15} style={{ color: 'var(--text-secondary)' }} />
            <input type="text" placeholder="Filter articles..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 text-sm bg-transparent outline-none" style={{ color: 'var(--text-primary)' }} />
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <input type="text" placeholder="New topic..." value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="text-sm bg-transparent outline-none w-28" style={{ color: 'var(--text-primary)' }} />
            <button type="submit"><RefreshCw size={14} style={{ color: 'var(--accent)' }} /></button>
          </div>
        </form>
        <div className="flex items-center gap-2">
          <ArrowUpDown size={15} style={{ color: 'var(--text-secondary)' }} />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="text-sm rounded-xl px-3 py-2 outline-none"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
            <option value="publishedAt">Newest first</option>
            <option value="title">A–Z</option>
          </select>
        </div>
      </div>

      {!loading && (
        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
          Showing <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{articles.length}</span>
          {totalCount !== articles.length && ` of ${totalCount}`} articles
        </p>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="shimmer rounded-2xl h-64" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3" style={{ color: 'var(--text-secondary)' }}>
          <Search size={36} className="opacity-30" />
          <p>No articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article, i) => (
            <NewsCard key={article.url || i} article={article} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
