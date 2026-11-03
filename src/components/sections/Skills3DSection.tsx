import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Enhanced3DScene } from '../3d/Enhanced3DScene';
import { TextReveal } from '../animations/TextReveal';
import { Skill } from '../3d/InteractiveSkillsOrb';
import { Code2, Server, Database, Wrench, Brain, Layers, X } from 'lucide-react';

export const Skills3DSection = () => {
  const [showMatrix, setShowMatrix] = useState(false);

  // Core standout skills shown in 3D (clean, uncluttered, highly readable)
  const core3DSkills: Skill[] = [
    // Languages
    { name: 'Java', level: 5, category: 'languages' },
    { name: 'Python', level: 5, category: 'languages' },
    { name: 'SQL', level: 5, category: 'languages' },
    { name: 'C++', level: 4, category: 'languages' },
    { name: 'JavaScript', level: 4, category: 'languages' },

    // Backend
    { name: 'Spring Boot', level: 5, category: 'backend' },
    { name: 'Spring Security', level: 5, category: 'backend' },
    { name: 'Spring Data JPA', level: 5, category: 'backend' },
    { name: 'REST APIs', level: 5, category: 'backend' },
    { name: 'FastAPI', level: 4, category: 'backend' },

    // Database & Messaging
    { name: 'PostgreSQL', level: 5, category: 'database' },
    { name: 'Kafka', level: 4, category: 'database' },
    { name: 'Redis', level: 4, category: 'database' },
    { name: 'Flyway', level: 4, category: 'database' },
    { name: 'Supabase', level: 5, category: 'database' },

    // Tools & Testing
    { name: 'Docker', level: 4, category: 'tools' },
    { name: 'Git & GitHub', level: 5, category: 'tools' },
    { name: 'JUnit', level: 4, category: 'tools' },
    { name: 'Testcontainers', level: 4, category: 'tools' },

    // AI/ML
    { name: 'LangChain', level: 4, category: 'aiml' },
    { name: 'LangGraph', level: 4, category: 'aiml' },
    { name: 'RAG', level: 5, category: 'aiml' },
    { name: 'Pandas', level: 5, category: 'aiml' },
    { name: 'Scikit-learn', level: 4, category: 'aiml' },
  ];

  // Comprehensive categorized directory from CV
  const cvCategories = [
    {
      title: 'Languages',
      icon: Code2,
      color: '#64ffda',
      skills: ['Java', 'Python', 'SQL', 'C++', 'JavaScript', 'HTML', 'CSS']
    },
    {
      title: 'Backend Engineering',
      icon: Server,
      color: '#a855f7',
      skills: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'JWT', 'REST APIs', 'Hibernate', 'FastAPI']
    },
    {
      title: 'Database & Messaging',
      icon: Database,
      color: '#38bdf8',
      skills: ['PostgreSQL', 'Flyway', 'Kafka', 'Redis', 'Supabase', 'Qdrant']
    },
    {
      title: 'Tools & Testing',
      icon: Wrench,
      color: '#ff6b9d',
      skills: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Maven', 'JUnit', 'Testcontainers']
    },
    {
      title: 'AI / Machine Learning',
      icon: Brain,
      color: '#fbbf24',
      skills: ['LangChain', 'LangGraph', 'RAG', 'Spring AI', 'Pandas', 'Scikit-learn', 'NumPy', 'Seaborn', 'Matplotlib']
    }
  ];

  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Enhanced3DScene mode="skills" skills={core3DSkills} enableControls={true} cameraPosition={[0, 0, 11]} />
      </div>

      {/* Top Header */}
      <div className="absolute top-8 left-0 right-0 z-10 text-center px-6 pointer-events-none">
        <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <motion.div className="mb-2" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <motion.h1 className="text-2xl md:text-4xl font-extrabold text-gradient mb-1">
              Vaibhav Tripathi
            </motion.h1>
            <motion.p className="text-sm md:text-base text-primary font-semibold tracking-wider uppercase">
              Backend Developer & AI Engineer
            </motion.p>
          </motion.div>
          <div className="text-3xl md:text-5xl font-extrabold text-gradient">
            <TextReveal delay={200} type="fade">Technical Skills</TextReveal>
          </div>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-center px-4 w-full max-w-2xl">
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs md:text-sm text-muted-foreground glass px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
            <span className="text-primary font-medium">Drag orb to rotate • Hover nodes to illuminate neural connections</span>
          </span>

          <button
            onClick={() => setShowMatrix(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-bold glass border-2 border-primary text-primary hover:bg-primary/20 transition-all shadow-lg hover:scale-105"
          >
            <Layers className="w-4 h-4" />
            <span>View Full Skills Directory</span>
          </button>
        </motion.div>
      </div>

      {/* Comprehensive Skills Matrix Modal */}
      <AnimatePresence>
        {showMatrix && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMatrix(false)}
          >
            <motion.div
              className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto glass p-6 md:p-10 rounded-3xl border border-primary/40 shadow-2xl"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowMatrix(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/15 text-white/70 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-8">
                <h3 className="text-2xl md:text-4xl font-extrabold text-gradient mb-2">Technical Skills Directory</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Complete technical skill set categorized across backend systems, databases, messaging queues, AI/ML, and dev tools.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {cvCategories.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div 
                      key={group.title}
                      className="p-6 rounded-2xl border transition-all"
                      style={{
                        background: `${group.color}0e`,
                        borderColor: `${group.color}40`,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 rounded-xl" style={{ background: `${group.color}25` }}>
                          <Icon className="w-5 h-5" style={{ color: group.color }} />
                        </div>
                        <h4 className="font-bold text-lg md:text-xl text-foreground" style={{ color: group.color }}>
                          {group.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-medium border"
                            style={{
                              background: 'rgba(10, 10, 20, 0.7)',
                              borderColor: `${group.color}50`,
                              color: '#ffffff'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setShowMatrix(false)}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
                >
                  Close Directory
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
