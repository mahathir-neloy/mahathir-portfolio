import { motion } from 'framer-motion'
import { ArrowUpRight, BrainCircuit, Sigma, Cpu } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const focusAreas = [
  {
    title: 'Circuit Analysis',
    icon: BrainCircuit,
  },
  {
    title: 'Mathematics',
    icon: Sigma,
  },
  {
    title: 'Problem Solving',
    icon: Cpu,
  },
  {
    title: 'Engineering Fundamentals',
    icon: BrainCircuit,
  },
]

export default function App() {
  return (
    <main className="page-shell">
      <div className="background-layer">
        <div className="background-gradient" />
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="orb orb-three" />
      </div>

      <div className="content-wrap">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="layout-grid"
        >
          <motion.section variants={fadeUp} className="glass-card hero-card">
            <div className="eyebrow">Personal Profile</div>

            <div className="hero-copy">
              <h1>Mahathir Neloy</h1>

              <p className="subtitle">
                Electrical and Electronic Engineering Student at North South
                University
              </p>

              <p className="supporting-text">
                Focused on building strong fundamentals in engineering, problem
                solving, and continuous learning.
              </p>
            </div>

            <div className="button-row">
              <a
                href="https://sites.google.com/view/mahathirneloy/home"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-button"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.section>

          <div className="side-grid">
            <motion.section variants={fadeUp} className="glass-card info-card">
              <p className="card-label">About Me</p>
              <p className="card-text">
                I am an Electrical and Electronic Engineering student at North
                South University. I am focused on developing strong analytical
                thinking, mastering core engineering concepts, and continuously
                improving my technical skills. I am passionate about learning,
                discipline, and long-term growth.
              </p>
            </motion.section>

            <motion.section variants={fadeUp} className="glass-card info-card">
              <p className="card-label">Focus Areas</p>

              <div className="focus-grid">
                {focusAreas.map((item) => {
                  const Icon = item.icon

                  return (
                    <div key={item.title} className="focus-item">
                      <div className="focus-icon">
                        <Icon size={16} />
                      </div>
                      <span>{item.title}</span>
                    </div>
                  )
                })}
              </div>
            </motion.section>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
