import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

const stats = [
  { icon: '📊', number: 120, suffix: '+', label: 'Infographics Delivered', color: '#6c63ff' },
  { icon: '👁️', number: 8, suffix: 'M+', label: 'Cumulative Readers', color: '#00d4ff' },
  { icon: '🏆', number: 14, suffix: '', label: 'Design Awards Won', color: '#00ffa3' },
  { icon: '🤝', number: 40, suffix: '+', label: 'Global Clients Served', color: '#ff9f43' },
];

function AnimatedNum({ target, suffix, inView, color }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span className="stat-number" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
      {val}{suffix}
    </span>
  );
}

export default function ImpactStats() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="section stats-section" id="impact" ref={ref}>
      <div className="container">
        <motion.span
          className="section-label"
          style={{ textAlign: 'center', display: 'block' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          Impact
        </motion.span>
        <motion.h2
          className="section-title"
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Numbers That <span>Matter</span>
        </motion.h2>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <motion.div
              className="glass-card stat-card"
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i + 0.2 }}
            >
              <span className="stat-icon">{s.icon}</span>
              <AnimatedNum target={s.number} suffix={s.suffix} inView={inView} color={s.color} />
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
