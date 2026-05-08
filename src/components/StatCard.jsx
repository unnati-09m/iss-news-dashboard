import { motion } from 'framer-motion';

export default function StatCard({ icon, label, value, unit, sub, color = '#6366f1', index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="glass-card p-5 flex items-start gap-4 transition-all hover:scale-[1.02]"
      style={{ cursor: 'default' }}
    >
      {/* Icon */}
      <div
        className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl"
        style={{
          background: `${color}1a`,
          border: `1px solid ${color}44`,
          boxShadow: `0 0 14px ${color}22`,
        }}
      >
        {icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium mb-1 uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </p>
        {value !== null && value !== undefined ? (
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </span>
            {unit && <span className="text-sm font-medium" style={{ color }}>{unit}</span>}
          </div>
        ) : (
          <div className="shimmer h-8 w-24 rounded-lg mt-1" />
        )}
        {sub && <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{sub}</p>}
      </div>

      {/* Accent line */}
      <div className="absolute bottom-0 left-5 right-5 h-0.5 rounded-full opacity-40"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </motion.div>
  );
}
