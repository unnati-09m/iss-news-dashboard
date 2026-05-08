import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '10px 14px',
          fontSize: '13px',
          color: 'var(--text-primary)',
        }}
      >
        <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>🕐 {label}</p>
        <p style={{ color: '#6366f1', fontWeight: 600 }}>
          ⚡ {payload[0].value?.toLocaleString()} km/h
        </p>
      </div>
    );
  }
  return null;
};

export default function SpeedChart({ speedHistory }) {
  if (!speedHistory || speedHistory.length < 2) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full"
        style={{ color: 'var(--text-secondary)', minHeight: '200px' }}
      >
        <Zap size={32} className="mb-2 opacity-40" />
        <p className="text-sm">Collecting speed data...</p>
        <p className="text-xs mt-1 opacity-60">Updates every 15 seconds</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ width: '100%', height: '200px' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={speedHistory} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="speedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(99,102,241,0.1)"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="speed"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#speedGradient)"
            dot={false}
            activeDot={{ r: 5, fill: '#8b5cf6', stroke: '#6366f1', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
