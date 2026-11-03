import { motion } from 'framer-motion';
import { HoloTiltCard } from '../animations/HoloTiltCard';

const skills = [
  "Java", "Spring Boot", "Python", "SQL",
  "Spring Security", "Spring Data JPA", "PostgreSQL", "Kafka",
  "Redis", "Docker", "Flyway", "JUnit",
  "LangChain", "LangGraph", "RAG", "FastAPI"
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
                I'm <span className="text-primary font-semibold">Vaibhav Tripathi</span>, a Backend Developer & AI Engineer
                pursuing B.Tech CSE at Lovely Professional University with a <span className="text-primary font-semibold">CGPA of 8.0</span>.
                I specialize in architecting high-reliability backend services, distributed systems, and intelligent agentic workflows.
              </p>
              <p>
                My work spans designing leased job queues with idempotent database transactions,
                building secure microservices with Spring Boot & JWT, and orchestrating 7-agent LLM systems with
                LangGraph, Qdrant, and live SQL execution.
              </p>
              <p>
                Beyond backend engineering, I serve as a <span className="text-primary font-semibold">Patent Analyst Trainee at LPU</span>,
                evaluating prior-art across IEEE, WIPO, and Espacenet databases and drafting patent specifications.
                I'm also a hackathon winner — <span className="text-yellow-400 font-semibold">Global Rank 1 at VirtuHack</span> (21K+ participants),
                Rank 1 at Tech Synergy, and Finalist at SIH 2025 and The Unstoppable Hackathon (100k+ participants).
              </p>
            </div>

            {/* Education */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-bold text-foreground">Education</h3>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Lovely Professional University</p>
                    <p className="text-sm text-muted-foreground">B.Tech – CSE · CGPA: 8.0</p>
                  </div>
                  <span className="text-xs text-muted-foreground">Aug 2023 – Present</span>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Avadh Collegiate, Lucknow</p>
                    <p className="text-sm text-muted-foreground">Intermediate · PCM · 70%</p>
                  </div>
                  <span className="text-xs text-muted-foreground">2022</span>
                </div>
              </div>
              <div className="glass p-4 rounded-xl border border-primary/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-foreground">Avadh Collegiate, Lucknow</p>
                    <p className="text-sm text-muted-foreground">Matriculation · 91%</p>
                  </div>
                  <span className="text-xs text-muted-foreground">2020</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid with Holographic Tilt Card */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <HoloTiltCard glowColor="#a855f7" maxTilt={8} className="glass p-8 rounded-3xl border border-primary/25">
              <h3 className="text-2xl font-bold mb-6 text-neon">Core Technologies</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {skills.map((skill, index) => (
                  <motion.div key={skill}
                    initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.03 }} whileHover={{ scale: 1.08 }}
                    className="bg-primary/15 text-primary border border-primary/25 px-3.5 py-3 rounded-xl text-center font-medium text-sm hover:bg-primary/25 transition-all shadow-sm"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl border border-primary/30">
                <h4 className="font-semibold text-foreground mb-2">Engineering Focus</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">Resilient Webhook Infrastructure, Leased Queues, Microservices, and Multi-Agent Orchestration.</p>
              </div>
            </HoloTiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
