import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';

const skills = [
  { name: 'Data Visualization & Infographics', pct: 96, color: '#6c63ff' },
  { name: 'Adobe Illustrator & InDesign', pct: 92, color: '#00d4ff' },
  { name: 'Figma & UI/UX Design', pct: 88, color: '#00ffa3' },
  { name: 'Motion Graphics & After Effects', pct: 82, color: '#ff9f43' },
  { name: 'D3.js & Data Analysis', pct: 78, color: '#ff6b6b' },
  { name: 'Storytelling & Editorial Design', pct: 94, color: '#6c63ff' },
];

const tools = [
  { name: 'Illustrator', color: '#ff6b6b' },
  { name: 'InDesign', color: '#ff9f43' },
  { name: 'Figma', color: '#00ffa3' },
  { name: 'After Effects', color: '#00d4ff' },
  { name: 'D3.js', color: '#6c63ff' },
  { name: 'Tableau', color: '#ff6b6b' },
  { name: 'Canva Pro', color: '#ff9f43' },
  { name: 'Python', color: '#00d4ff' },
  { name: 'Photoshop', color: '#6c63ff' },
];

function SkillBar({ skill, index }) {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start({
        scaleX: 1,
        transition: { duration: 1.2, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] },
      });
    }
  }, [inView, controls, index]);

  return (
    <motion.div
      ref={ref}
      className="skill-item"
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="skill-header">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-pct">{skill.pct}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          style={{ width: `${skill.pct}%`, background: `linear-gradient(90deg, ${skill.color}, ${skill.color}90)` }}
          initial={{ scaleX: 0 }}
          animate={controls}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.span
          className="section-label"
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          What I Do
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Skill Set &amp; <span>Expertise</span>
        </motion.h2>

        <div className="skills-grid">
          <div className="skill-bars">
            {skills.map((skill, i) => (
              <SkillBar skill={skill} index={i} key={skill.name} />
            ))}
          </div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3>Design is how you<br />make people <span style={{ background: 'var(--gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>feel</span>.</h3>
            <p>
              I specialize in translating complexity into clarity — taking raw numbers, research, and reports and transforming them into visual narratives that inform, inspire, and drive action.
            </p>
            <p>
              From editorial infographics to interactive dashboards, I bridge the gap between data and design — making every pixel count.
            </p>

            <div className="tools-grid">
              {tools.map((t) => (
                <div className="tool-chip" key={t.name}>
                  <span className="tool-chip-dot" style={{ background: t.color }} />
                  {t.name}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
