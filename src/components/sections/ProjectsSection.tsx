import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { MagneticButton } from '../animations/MagneticButton';
import { TextReveal } from '../animations/TextReveal';
import { Github, ExternalLink } from 'lucide-react';
import { HoloTiltCard } from '../animations/HoloTiltCard';

const projects = [
  {
    title: "Reliable Webhook Delivery Service",
    description: "Built a multi-tenant webhook delivery service (10 REST endpoints), designed as a leased job queue sending HMAC-SHA256 signed callbacks with at-least-once delivery.",
    tech: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "Docker", "Testcontainers", "JUnit"],
    gradient: "from-sky-500 to-blue-600",
    color: "#38bdf8",
    date: "Aug 2026",
    github: "https://github.com/Vaibhav-0111",
    live: ""
  },
  {
    title: "NimbusCart — User Service (Microservice)",
    description: "User microservice with Spring Boot, Spring Data JPA and PostgreSQL using layered architecture, secured with JWT authentication and role-based access control.",
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA/Hibernate", "PostgreSQL", "Flyway", "Maven"],
    gradient: "from-emerald-500 to-teal-600",
    color: "#34d399",
    date: "Jul 2026 – Aug 2026",
    github: "https://github.com/Vaibhav-0111",
    live: ""
  },
  {
    title: "Autonomous Enterprise Intelligence System",
    description: "7-agent LangGraph multi-agent system (Planner, Retriever, SQL, Analytics, Visualization, Explanation, Critic) answering complex business queries via document RAG and SQL execution.",
    tech: ["Python", "LangGraph", "LangChain", "GPT-4o", "Qdrant", "PostgreSQL", "FastAPI", "Streamlit", "Docker"],
    gradient: "from-purple-500 to-indigo-600",
    color: "#a855f7",
    date: "Mar 2025",
    github: "https://github.com/Vaibhav-0111/enterprise-agentic-rag",
    live: ""
  },
  {
    title: "Agro – AI Crop Health & Stress Predictor",
    description: "Crop disease and stress prediction system using CNN + LSTM on PlantVillage (~54K images) and sensor time-series data, reaching 96.3% accuracy, deployed with ONNX Runtime.",
    tech: ["Python", "CNN", "LSTM", "ONNX Runtime", "Gemini API", "PyTorch"],
    gradient: "from-green-500 to-emerald-600",
    color: "#64ffda",
    date: "Oct 2025",
    github: "https://green-eye-tlbw.vercel.app/",
    live: "https://green-eye-tlbw.vercel.app/"
  },
  {
    title: "COVID-19 Variants Detection Analyzer",
    description: "Interactive Streamlit analytics platform for SARS-CoV-2 variant evolution, transmission trends and ML lineage classification (Random Forest 95.1% accuracy).",
    tech: ["Python", "Pandas", "NumPy", "Plotly", "Matplotlib", "Seaborn", "Scikit-learn", "Streamlit"],
    gradient: "from-pink-500 to-rose-600",
    color: "#ff6b9d",
    date: "Jun 2025",
    github: "https://github.com/Vaibhav-0111/COVID-19-Detection-Analyzer",
    live: ""
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
            <TextReveal delay={200} type="fade">
              Featured Projects
            </TextReveal>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore my latest work in backend engineering, distributed systems, and agentic AI solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="h-full"
            >
              <HoloTiltCard glowColor={project.color} maxTilt={10} className="h-full">
                <Card className="glass border-border/20 hover:border-primary/50 transition-all duration-smooth h-full flex flex-col justify-between p-2">
                  <CardHeader>
                    <div className={`w-full h-32 bg-gradient-to-r ${project.gradient} rounded-xl mb-4 opacity-85 group-hover:opacity-100 transition-opacity flex items-center justify-between p-4 shadow-inner`}>
                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-black/50 text-white backdrop-blur-sm">
                        {project.date}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-primary/15 text-primary rounded-md text-xs font-medium border border-primary/25"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-3 pt-2">
                      <MagneticButton 
                        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md text-sm flex items-center justify-center gap-1.5 shadow-md"
                        onClick={() => window.open(project.github, '_blank')}
                      >
                        <Github className="w-4 h-4" /> Code
                      </MagneticButton>
                      {project.live && (
                        <MagneticButton 
                          className="flex-1 border border-primary text-primary hover:bg-primary/10 px-4 py-2 rounded-md text-sm bg-transparent flex items-center justify-center gap-1.5 shadow-md"
                          onClick={() => window.open(project.live, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </MagneticButton>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </HoloTiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
