import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const radarData = [
  { subject: 'Editorial', A: 96 },
  { subject: 'Motion', A: 82 },
  { subject: 'Data Viz', A: 95 },
  { subject: 'UI/UX', A: 88 },
  { subject: 'Print', A: 90 },
  { subject: 'Strategy', A: 85 },
];

const barData = [
  { name: 'Infographics', count: 120 },
  { name: 'Dashboards', count: 45 },
  { name: 'Reports', count: 38 },
  { name: 'Animations', count: 22 },
  { name: 'Presentations', count: 60 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(13,17,23,0.95)',
        border: '1px solid rgba(108,99,255,0.4)',
        borderRadius: 12,
        padding: '10px 16px',
        fontFamily: 'Outfit, sans-serif',
        fontSize: '0.875rem',
        color: '#f0f4ff',
      }}>
        <p style={{ color: '#8892b0', marginBottom: 4 }}>{label}</p>
        <p style={{ color: '#6c63ff', fontWeight: 700 }}>{payload[0].value} projects</p>
      </div>
    );
  }
  return null;
};

export default function Charts() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="charts" ref={ref}>
      <div className="container">
        <motion.span
          className="section-label"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          By the Numbers
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Skills &amp; <span>Output Breakdown</span>
        </motion.h2>

        <div className="chart-section-grid">
          <motion.div
            className="glass-card chart-card"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="chart-card-title">Design Competency Radar</div>
            <div className="chart-card-subtitle">Proficiency across key design disciplines</div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="rgba(108,99,255,0.2)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#8892b0', fontFamily: 'Outfit', fontSize: 13, fontWeight: 600 }}
                />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#6c63ff"
                  fill="#6c63ff"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            className="glass-card chart-card"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <div className="chart-card-title">Projects by Category</div>
            <div className="chart-card-subtitle">Total deliverables across 8+ years of work</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#8892b0', fontFamily: 'Outfit', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#8892b0', fontFamily: 'Outfit', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(108,99,255,0.08)' }} />
                <Bar dataKey="count" fill="url(#barGrad)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6c63ff" />
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
