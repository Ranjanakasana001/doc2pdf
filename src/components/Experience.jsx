import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    date: '2022 — Present',
    role: 'Senior Infographic Designer',
    company: 'The Visual Times · Full-time',
    desc: 'Lead a team of 4 designers crafting data-driven editorial infographics for a digital media outlet with 3M+ monthly readers. Designed interactive web features, motion graphics packages, and annual report visualizations.',
    tags: ['Data Viz', 'Editorial Design', 'Motion Graphics', 'Team Lead'],
  },
  {
    date: '2020 — 2022',
    role: 'Data Visualization Designer',
    company: 'Insight Analytics Agency · Full-time',
    desc: 'Created infographics and dashboards for Fortune 500 clients across healthcare, finance, and tech sectors. Delivered 60+ projects per year across print and digital formats.',
    tags: ['Dashboard Design', 'Tableau', 'D3.js', 'Client-Facing'],
  },
  {
    date: '2018 — 2020',
    role: 'Graphic Designer',
    company: 'BrightBrand Studio · Full-time',
    desc: 'Built brand identities, marketing materials, and presentation decks. First exposure to data storytelling through annual report design and infographic campaigns.',
    tags: ['Branding', 'Illustrator', 'Print Design', 'Presentations'],
  },
  {
    date: '2017 — 2018',
    role: 'Freelance Infographic Artist',
    company: 'Self-Employed',
    desc: 'Designed infographics for NGOs, startups, and academic researchers. Built portfolio from zero and developed strong client communication skills.',
    tags: ['Freelance', 'NGO', 'Academic', 'Portfolio Building'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.span
          className="section-label"
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          Career Path
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          My <span>Experience</span>
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          8+ years of turning data into stories that people actually read.
        </motion.p>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              className="timeline-item"
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i + 0.3 }}
            >
              <div className="glass-card timeline-card">
                <div className="timeline-date">{exp.date}</div>
                <div className="timeline-role">{exp.role}</div>
                <div className="timeline-company">{exp.company}</div>
                <p className="timeline-desc">{exp.desc}</p>
                <div className="timeline-tags">
                  {exp.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
