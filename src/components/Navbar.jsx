import { motion } from 'framer-motion';
import { Satellite } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ isDark, onToggle, position }) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-40 w-full"
      style={{
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 14px rgba(99,102,241,0.4)' }}
          >
            <Satellite size={18} color="white" />
          </div>
          <div>
            <h1
              className="font-bold text-base leading-none gradient-text"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              ISS Dashboard
            </h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              Live Tracker &amp; Space News
            </p>
          </div>
        </div>

        {/* Centre nav */}
        <nav className="hidden md:flex items-center gap-1">
          {['Tracker', 'Crew', 'News'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all hover:opacity-80"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-secondary)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Live indicator */}
          {position && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)' }}>
              <div className="live-dot w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
              <span className="text-xs font-medium" style={{ color: '#10b981' }}>Live</span>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {position.lat.toFixed(2)}°, {position.lon.toFixed(2)}°
              </span>
            </div>
          )}
          <ThemeToggle isDark={isDark} onToggle={onToggle} />
        </div>
      </div>
    </motion.header>
  );
}
