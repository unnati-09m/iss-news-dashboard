import { lazy, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Zap, Users, Newspaper } from 'lucide-react';
import { useISSData } from '../hooks/useISSData';
import { useNews } from '../hooks/useNews';
import StatCard from '../components/StatCard';
import Astronauts from '../components/Astronauts';
import SpeedChart from '../components/SpeedChart';
import NewsSection from '../components/NewsSection';

const ISSMap = lazy(() => import('../components/ISSMap'));

const sectionStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  borderRadius: '20px',
  padding: '24px',
};

const sectionHeadingStyle = {
  fontFamily: "'Space Grotesk', sans-serif",
  color: 'var(--text-primary)',
  fontWeight: 700,
  fontSize: '16px',
  marginBottom: '16px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

export default function Dashboard({ onPositionChange }) {
  const { position, trajectory, speed, speedHistory, astronauts, loading: issLoading } = useISSData();
  const news = useNews();

  useEffect(() => {
    if (position && onPositionChange) {
      onPositionChange(position);
    }
  }, [position, onPositionChange]);

  return (
    <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 space-y-8">

      {/* ── Stat Cards ─────────────────────────────────────────────────────── */}
      <section id="tracker">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard index={0} icon="📍" label="Latitude" color="#6366f1"
            value={position ? position.lat.toFixed(4) : null} unit="°" />
          <StatCard index={1} icon="🌐" label="Longitude" color="#8b5cf6"
            value={position ? position.lon.toFixed(4) : null} unit="°" />
          <StatCard index={2} icon="🏔️" label="Altitude" color="#06b6d4"
            value={position?.altitude} unit="km"
            sub="Above sea level" />
          <StatCard index={3} icon="⚡" label="Speed" color="#10b981"
            value={speed || position?.velocity} unit="km/h"
            sub="Haversine calculated" />
        </div>
      </section>

      {/* ── Map + Side Panel ───────────────────────────────────────────────── */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Map */}
          <div className="lg:col-span-2" style={{ ...sectionStyle, padding: '16px', minHeight: '420px' }}>
            <p style={sectionHeadingStyle}>
              <MapPin size={18} style={{ color: '#6366f1' }} />
              Live ISS Position
              <span className="flex items-center gap-1 ml-auto">
                <span className="live-dot w-2 h-2 rounded-full inline-block" style={{ background: '#10b981' }} />
                <span className="text-xs font-normal" style={{ color: '#10b981' }}>Updates every 15s</span>
              </span>
            </p>
            <div style={{ height: '360px' }}>
              <Suspense fallback={
                <div className="shimmer w-full h-full rounded-2xl" style={{ minHeight: '360px' }} />
              }>
                {position ? (
                  <ISSMap position={position} trajectory={trajectory} />
                ) : (
                  <div className="shimmer w-full rounded-2xl" style={{ height: '360px' }} />
                )}
              </Suspense>
            </div>
          </div>

          {/* Crew */}
          <div id="crew" style={sectionStyle}>
            <p style={sectionHeadingStyle}>
              <Users size={18} style={{ color: '#8b5cf6' }} />
              Crew in Space
              {astronauts.length > 0 && (
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-normal"
                  style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.3)' }}>
                  {astronauts.length} aboard
                </span>
              )}
            </p>
            <Astronauts astronauts={astronauts} loading={issLoading} />
          </div>
        </div>
      </section>

      {/* ── Speed Chart ────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <p style={sectionHeadingStyle}>
          <Zap size={18} style={{ color: '#10b981' }} />
          ISS Speed Over Time
          <span className="ml-auto text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
            Last {speedHistory.length} readings
          </span>
        </p>
        <SpeedChart speedHistory={speedHistory} />
      </section>

      {/* ── News ───────────────────────────────────────────────────────────── */}
      <section id="news" style={sectionStyle}>
        <p style={sectionHeadingStyle}>
          <Newspaper size={18} style={{ color: '#f59e0b' }} />
          Space News
        </p>
        <NewsSection
          articles={news.articles}
          totalCount={news.totalCount}
          loading={news.loading}
          error={news.error}
          searchQuery={news.searchQuery}
          setSearchQuery={news.setSearchQuery}
          sortBy={news.sortBy}
          setSortBy={news.setSortBy}
          search={news.search}
        />
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center pb-6"
        style={{ color: 'var(--text-secondary)', fontSize: '13px' }}
      >
        ISS data via{' '}
        <a href="https://wheretheiss.at" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
          wheretheiss.at
        </a>{' '}
        &amp; open-notify.org · News via GNews · AI via Hugging Face
      </motion.footer>
    </main>
  );
}
