import { motion } from 'framer-motion';

const skills = [
  "Python", "C++", "Java", "SQL",
  "LangChain", "LangGraph", "NumPy", "Pandas", "SQLite",
  "Scikit-learn", "FastAPI", "Docker", "Streamlit",
  "Power BI", "Git", "Jupyter", "MySQL"
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gradient">About Me</h2>

            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                I'm <span className="text-primary font-semibold">Vaibhav Tripathi</span>, a B.Tech CSE student at
                Lovely Professional University with a <span className="text-primary font-semibold">CGPA of 8.00</span>.
                I'm passionate about building AI-powered systems, data science pipelines, and impactful digital solutions.
              </p>
              <p>
                My journey spans from agentic AI systems with LangGraph and FastAPI to
                remote sensing pipelines for precision agriculture. I've built 7-agent LLM
                pipelines, RAG systems with 24,000+ document chunks, and ML-driven early
                warning systems — all while maintaining a strong academic record.
              </p>
              <p>
                Beyond code, I work as a <span className="text-primary font-semibold">Patent Analyst Trainee at LPU</span>,
                conducting prior art searches, drafting patent specifications, and supporting IP strategy.
                I'm also a hackathon winner — <span className="text-yellow-400 font-semibold">Global Rank 1 at Virtu Hack</span> (21K+ participants),
                SIH 2025 Finalist, and Unstoppable Hackathon Finalist (1 Lakh+ participants).
              </p>
            </div>

            {/* Education */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-bold text-foreground">Education</h3>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Lovely Professional University</p>
                    <p className="text-sm text-muted-foreground">B.Tech – CSE · CGPA: 8.00</p>
                  </div>
                  <span className="text-xs text-muted-foreground">Aug '21 – Present</span>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Avadh Collegiate</p>
                    <p className="text-sm text-muted-foreground">Intermediate · PCM · 70%</p>
                  </div>
                  <span className="text-xs text-muted-foreground">2021–22</span>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Avadh Collegiate</p>
                    <p className="text-sm text-muted-foreground">Matriculation · 91%</p>
                  </div>
                  <span className="text-xs text-muted-foreground">2019–20</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-neon">Skills & Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <motion.div key={skill}
                  initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }} whileHover={{ scale: 1.1 }}
                  className="bg-primary/20 text-primary px-4 py-3 rounded-lg text-center font-medium hover:bg-primary/30 transition-colors"
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            <motion.div className="mt-8 p-6 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg" whileHover={{ scale: 1.02 }}>
              <h4 className="font-semibold text-foreground mb-2">Currently Exploring</h4>
              <p className="text-muted-foreground">Agentic AI Systems, RAG Pipelines & Advanced ML Architectures</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
