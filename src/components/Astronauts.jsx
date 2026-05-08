import { motion } from 'framer-motion';
import { User, Rocket } from 'lucide-react';

// Craft badge colours
const craftColors = {
  ISS: { bg: 'rgba(99,102,241,0.15)', color: '#6366f1', border: 'rgba(99,102,241,0.4)' },
  Tiangong: { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', border: 'rgba(239,68,68,0.4)' },
  default: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', border: 'rgba(16,185,129,0.4)' },
};

function getCraftStyle(craft) {
  return craftColors[craft] || craftColors.default;
}

// Deterministic astronaut avatar colour based on name
function avatarColor(name) {
  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
  let hash = 0;
  for (const ch of name) hash += ch.charCodeAt(0);
  return colors[hash % colors.length];
}

export default function Astronauts({ astronauts, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="shimmer rounded-xl h-14" />
        ))}
      </div>
    );
  }

  if (!astronauts.length) {
    return (
      <div
        className="flex flex-col items-center justify-center py-8"
        style={{ color: 'var(--text-secondary)' }}
      >
        <Rocket size={32} className="mb-2 opacity-40" />
        <p className="text-sm">No data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 overflow-y-auto" style={{ maxHeight: '320px' }}>
      {astronauts.map((person, i) => {
        const style = getCraftStyle(person.craft);
        const color = avatarColor(person.name);
        const initials = person.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();

        return (
          <motion.div
            key={person.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="flex items-center gap-3 p-3 rounded-xl transition-all"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
            }}
          >
            {/* Avatar */}
            <div
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: color, boxShadow: `0 0 10px ${color}60` }}
            >
              {initials}
            </div>

            {/* Name & craft */}
            <div className="flex-1 min-w-0">
              <p
                className="font-medium text-sm truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {person.name}
              </p>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{
                  background: style.bg,
                  color: style.color,
                  border: `1px solid ${style.border}`,
                }}
              >
                {person.craft}
              </span>
            </div>

            <User size={14} style={{ color: 'var(--text-secondary)' }} />
          </motion.div>
        );
      })}
    </div>
  );
}
