import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const works = [
  {
    category: 'Data Journalism',
    title: 'The Global Water Crisis',
    desc: 'A 12-panel editorial infographic series exposing water scarcity data across 40 countries. Published in The Visual Times.',
    emoji: '🌊',
    gradient: 'linear-gradient(135deg, #0d1b4b 0%, #0a3d62 100%)',
    accent: '#00d4ff',
  },
  {
    category: 'Interactive Dashboard',
    title: 'Climate Change Index',
    desc: 'An interactive web visualization tracking global temperature anomalies, CO₂ levels, and ice cap data from 1880–2024.',
    emoji: '🌍',
    gradient: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 100%)',
    accent: '#ff9f43',
  },
  {
    category: 'Annual Report',
    title: 'UNICEF Year in Review',
    desc: "Full data visualization package for UNICEF's 2023 annual report — 40+ custom charts, maps, and infographic spreads.",
    emoji: '📊',
    gradient: 'linear-gradient(135deg, #0a0e1a 0%, #1a0a3d 100%)',
    accent: '#6c63ff',
  },
  {
    category: 'Motion Infographic',
    title: 'The Future of Work',
    desc: 'A 90-second animated infographic exploring remote work trends, AI adoption, and workforce statistics worldwide.',
    emoji: '⚡',
    gradient: 'linear-gradient(135deg, #0f0a00 0%, #2d1a00 100%)',
    accent: '#ffd700',
  },
  {
    category: 'Print Campaign',
    title: 'Health & Nutrition Atlas',
    desc: 'A 6-page printed infographic atlas for the WHO, translating decades of nutritional data into accessible visual language.',
    emoji: '🏥',
    gradient: 'linear-gradient(135deg, #001a0f 0%, #003d1f 100%)',
    accent: '#00ffa3',
  },
  {
    category: 'Social Media Series',
    title: 'Economy in 60 Seconds',
    desc: 'A viral Instagram carousel series breaking down complex economic concepts — each edition reaching 200K+ impressions.',
    emoji: '📈',
    gradient: 'linear-gradient(135deg, #1a0a14 0%, #3d0a2d 100%)',
    accent: '#ff6b6b',
  },
];

export default function Work() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="section" id="work" ref={ref}>
      <div className="container">
        <motion.span
          className="section-label"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          Portfolio
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Selected <span>Work</span>
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A curated selection of infographic projects spanning editorial, interactive, motion, and print.
        </motion.p>

        <div className="work-grid">
          {works.map((w, i) => (
            <motion.div
              className="work-card"
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i + 0.25 }}
            >
              <div className="work-card-inner">
                <div
                  className="work-visual"
                  style={{ background: w.gradient }}
                >
                  <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.2))' }}>
                    {w.emoji}
                  </span>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at 50% 50%, ${w.accent}18, transparent 70%)`,
                  }} />
                </div>
                <div className="work-info">
                  <div className="work-category" style={{ color: w.accent }}>{w.category}</div>
                  <div className="work-title">{w.title}</div>
                  <p className="work-desc">{w.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
