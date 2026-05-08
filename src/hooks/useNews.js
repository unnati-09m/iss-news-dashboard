import { useState, useEffect, useCallback } from 'react';
import { fetchNews } from '../services/api';
import { loadNewsCache, saveNewsCache } from '../utils/storage';

export function useNews() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('publishedAt'); // 'publishedAt' | 'title'
  const [activeQuery, setActiveQuery] = useState('space NASA ISS');

  const loadNews = useCallback(async (query) => {
    setLoading(true);
    setError(null);

    // Check cache first
    const cached = loadNewsCache(query);
    if (cached) {
      setArticles(cached);
      setLoading(false);
      return;
    }

    try {
      const data = await fetchNews(query, 12);
      setArticles(data);
      saveNewsCache(data, query);
    } catch (err) {
      setError(err.message || 'Failed to load news.');
      console.error('News fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadNews(activeQuery);
  }, [loadNews, activeQuery]);

  // Filter + sort whenever articles, searchQuery, or sortBy changes
  useEffect(() => {
    let result = [...articles];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title?.toLowerCase().includes(q) ||
          a.description?.toLowerCase().includes(q) ||
          a.source?.name?.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'title') {
        return (a.title || '').localeCompare(b.title || '');
      }
      // Default: sort by date (newest first)
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    setFilteredArticles(result);
  }, [articles, searchQuery, sortBy]);

  const search = useCallback((query) => {
    setActiveQuery(query || 'space NASA ISS');
  }, []);

  return {
    articles: filteredArticles,
    totalCount: articles.length,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    search,
  };
}
