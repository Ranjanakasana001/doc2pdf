import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className="contact-glow" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.span
          className="section-label"
          style={{ textAlign: 'center', display: 'block' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          Get In Touch
        </motion.span>

        <motion.h2
          className="section-title"
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Let's Build Something<br />
          <span>Remarkable</span>
        </motion.h2>

        <motion.p
          className="section-subtitle"
          style={{ textAlign: 'center', margin: '0 auto' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Open to full-time roles, freelance projects, and consulting opportunities. Let's turn your data into a story worth telling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <a href="mailto:alex@infoviz.design" className="contact-email">
            ✉️ &nbsp; alex@infoviz.design
          </a>
        </motion.div>

        <motion.div
          className="social-links"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {[
            { icon: 'in', label: 'LinkedIn', href: '#' },
            { icon: '🐦', label: 'Twitter', href: '#' },
            { icon: 'Be', label: 'Behance', href: '#' },
            { icon: '🎨', label: 'Dribbble', href: '#' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="social-link"
              title={s.label}
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
