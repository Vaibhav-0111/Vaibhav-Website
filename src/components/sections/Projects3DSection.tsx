import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei';
import { ProjectShowcase3D } from '../3d/ProjectShowcase3D';
import { EnhancedParticleField } from '../3d/EnhancedParticleField';
import { Suspense } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { Badge } from '../ui/badge';

const projects = [
  {
    title: "Autonomous Enterprise\nIntelligence System",
    description: "Designed a 7-agent LangGraph pipeline — Planner, Retriever, SQL, Analytics, Visualization, Explanation, and Critic — to autonomously answer complex business questions via document retrieval, database querying, and insight generation. Achieved 94% average output confidence.",
    bullets: [
      "RAG pipeline with Qdrant embedding 24,000+ document chunks",
      "Natural language → SQL agent using GPT-4o with live PostgreSQL",
      "Deployed via Docker Compose with FastAPI + Streamlit UI",
    ],
    tech: ["Python", "LangGraph", "LangChain", "GPT-4o", "Qdrant", "PostgreSQL", "FastAPI", "Streamlit", "Docker"],
    color: "#a855f7",
    github: "https://github.com/Vaibhav-0111/enterprise-agentic-rag",
    live: "",
    date: "Mar '25"
  },
  {
    title: "Agro-AI",
    description: "Built an AI-powered remote sensing pipeline to monitor crop health, soil conditions, and pest risks using multispectral and hyperspectral imagery combined with ground-sensor data.",
    bullets: [
      "CNN–LSTM models on Sentinel, Landsat & Indian Pines datasets",
      "3D visual dashboards with real-time crop stress alerts",
      "ML-driven early warning system for precision agriculture",
    ],
    tech: ["Python", "Machine Learning", "CNN-LSTM", "HTML", "CSS", "JavaScript"],
    color: "#64ffda",
    github: "https://green-eye-tlbw.vercel.app/",
    live: "https://green-eye-tlbw.vercel.app/",
    date: "Oct '25"
  },
  {
    title: "COVID-19 Variants\nDetection Analyzer",
    description: "Established a data-driven system to analyze global COVID-19 variant patterns, transmission behavior, and infection outcomes using large-scale genomic and epidemiological data.",
    bullets: [
      "Logistic Regression, Random Forest & SVM for variant classification",
      "Pandas & NumPy preprocessing on genomic datasets",
      "Matplotlib & Seaborn visualizations of regional spread trends",
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    color: "#ff6b9d",
    github: "https://github.com/Vaibhav-0111/COVID-19-Detection-Analyzer",
    live: "",
    date: "Jun '25"
  },
  {
    title: "NEONLIB — Secure\nLibrary System",
    description: "A full-featured Library Management System built with Python, Streamlit & SQLite. Features a cyberpunk neon dark theme, strict 3-layer MVC architecture, and a complete set of DSA-powered operations.",
    bullets: [
      "8-table relational schema with SHA-256 auth, role-based access (Admin/Student), and SQL injection prevention via parameterized queries",
      "DSA-driven: Linear Search O(n), Hash lookups O(1), Timsort O(n log n) for top-borrowed books, Set comprehension for unique authors",
      "Full feature set: book issue/return with ₹5/day fines, wishlist, star ratings, reading history, notifications, and book requests with admin approval",
    ],
    tech: ["Python", "Streamlit", "SQLite", "SHA-256", "DSA", "MVC"],
    color: "#22d3ee",
    github: "https://github.com/Vaibhav-0111/neonlib",
    live: "",
    date: "Jan '26"
  }
];

export const Projects3DSection = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const selectedProject = selected !== null ? projects[selected] : null;

  return (
    <section id="projects" className="relative min-h-screen overflow-hidden">
      {/* Full-screen 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={75} />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={selected === null}
            autoRotate={false}
          />
          <ambientLight intensity={0.15} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#a855f7" />
          <pointLight position={[-10, -10, -10]} intensity={0.9} color="#64ffda" />
          <pointLight position={[0, 10, -10]} intensity={0.6} color="#ff6b9d" />
          <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={0.8} />
          <Suspense fallback={null}>
            <ProjectShowcase3D projects={projects} onSelect={setSelected} selected={selected} />
            <EnhancedParticleField count={1500} interactive={true} color="#a855f7" speed={0.012} />
          </Suspense>
        </Canvas>
      </div>

      {/* Top title */}
      <div className="absolute top-8 left-0 right-0 z-10 text-center pointer-events-none">
        <motion.h2
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>
        <motion.p className="text-muted-foreground mt-2 text-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        >
          Click a cube to explore • Drag to navigate
        </motion.p>
      </div>

      {/* Side panel — slides in on cube click, exactly like the video */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="absolute top-0 left-0 h-full z-20 flex items-center"
            initial={{ opacity: 0, x: -340 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -340 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <div
              className="relative m-4 md:m-8 p-6 md:p-8 rounded-2xl max-w-sm w-80 md:w-96"
              style={{
                background: 'rgba(0,0,0,0.82)',
                border: `1.5px solid ${selectedProject.color}`,
                backdropFilter: 'blur(18px)',
                boxShadow: `0 0 40px ${selectedProject.color}30`,
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4 text-white/60" />
              </button>

              {/* Date */}
              <p className="text-xs text-white/40 mb-2 font-mono">{selectedProject.date}</p>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 leading-tight" style={{ color: selectedProject.color }}>
                {selectedProject.title.replace('\n', ' ')}
              </h3>

              {/* Description */}
              <p className="text-white/75 text-sm leading-relaxed mb-4">
                {selectedProject.description}
              </p>

              {/* Bullet points */}
              <ul className="space-y-1.5 mb-5">
                {selectedProject.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-white/60">
                    <span style={{ color: selectedProject.color }} className="mt-0.5 shrink-0">▸</span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="mb-5">
                <p className="text-xs font-bold mb-2" style={{ color: selectedProject.color }}>Tech Stack:</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-md font-medium"
                      style={{ background: `${selectedProject.color}18`, border: `1px solid ${selectedProject.color}60`, color: '#ffffff' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all hover:scale-105"
                  style={{ background: `${selectedProject.color}22`, border: `1px solid ${selectedProject.color}`, color: selectedProject.color }}>
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                {selectedProject.live && (
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all hover:scale-105"
                    style={{ background: `${selectedProject.color}22`, border: `1px solid ${selectedProject.color}`, color: selectedProject.color }}>
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom buttons */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-4">
        <motion.a href="https://github.com/Vaibhav-0111?tab=repositories" target="_blank" rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
          style={{ background: 'rgba(100,255,218,0.15)', border: '1.5px solid #64ffda', color: '#64ffda', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        >
          View All Projects
        </motion.a>
        <motion.a href="/resume" 
          className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
          style={{ background: 'rgba(168,85,247,0.15)', border: '1.5px solid #a855f7', color: '#a855f7', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
        >
          Download Resume
        </motion.a>
      </div>
    </section>
  );
};
