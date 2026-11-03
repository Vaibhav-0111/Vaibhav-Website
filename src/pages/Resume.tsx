import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Mail, Linkedin, Github, Phone, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Resume() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header Actions */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <Button variant="outline" onClick={() => navigate('/')} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Button>
          <Button
            onClick={() => window.open('/vaibhav-tripathi-cv.pdf', '_blank')}
            className="gap-2 bg-primary text-primary-foreground"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl shadow-xl p-8 md:p-12 print:shadow-none print:p-8 border border-border/40"
          id="resume-content"
        >
          {/* Header */}
          <div className="border-b border-border pb-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
              <h1 className="text-4xl md:text-5xl font-bold text-gradient">Vaibhav Tripathi</h1>
              <span className="text-primary font-semibold text-lg">Backend Developer | Java | Spring Boot</span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-3">
              <a href="mailto:vaibhavtripathi724@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />vaibhavtripathi724@gmail.com
              </a>
              <a href="https://linkedin.com/in/vaibhavtripathi75" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />vaibhavtripathi75
              </a>
              <a href="https://github.com/Vaibhav-0111" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Github className="w-4 h-4" />Vaibhav-0111
              </a>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />+91 9198446066
              </span>
            </div>
          </div>

          {/* Technical Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Technical Skills
            </h2>
            <div className="ml-4 space-y-2.5 text-sm">
              <div>
                <span className="font-semibold text-foreground">Languages:</span>
                <span className="text-muted-foreground ml-2">Java, Python, SQL, C++, JavaScript, HTML, CSS</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">Backend:</span>
                <span className="text-muted-foreground ml-2">Spring Boot, Spring MVC, Spring Data JPA, Spring Security, JWT, REST APIs, Hibernate, FastAPI</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">Database & Messaging:</span>
                <span className="text-muted-foreground ml-2">PostgreSQL, Flyway, Kafka, Redis, Supabase, Qdrant</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">Tools & Testing:</span>
                <span className="text-muted-foreground ml-2">Git, GitHub, Docker, Docker Compose, Maven, JUnit, Testcontainers, Jupyter Notebook, Power BI, Excel</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">AI / ML:</span>
                <span className="text-muted-foreground ml-2">LangChain, LangGraph, RAG, Spring AI, Pandas, Scikit-learn, NumPy, Seaborn, Matplotlib</span>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Projects
            </h2>
            <div className="ml-4 space-y-6">

              {/* Project 1 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Reliable Webhook Delivery Service</h3>
                    <p className="text-xs text-primary font-medium">Java, Spring Boot, Spring Data JPA, PostgreSQL, Flyway, Docker, Testcontainers, JUnit</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1 sm:mt-0">
                    <a href="https://github.com/Vaibhav-0111" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 text-xs">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">Aug 2026</span>
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Built a multi-tenant webhook delivery service (10 REST endpoints), designed as a leased job queue sending HMAC-SHA256 signed callbacks with at-least-once delivery.</li>
                  <li>Saved events and deliveries in one @Transactional with idempotent ingestion; claimed jobs using FOR UPDATE SKIP LOCKED and a 30s crash-recovery lease (zero double-claims, 5 workers, 100 deliveries).</li>
                  <li>Implemented decorrelated-jitter retries (8 attempts, dead-letter and redrive), a per-endpoint circuit breaker, SSRF-safe URL validation and tenant isolation via TenantFilter.</li>
                  <li>Used Flyway migrations, JUnit and Testcontainers tests, Docker Compose and Actuator health checks.</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">NimbusCart — User Service (Microservice)</h3>
                    <p className="text-xs text-primary font-medium">Java, Spring Boot, Spring Security, JWT, JPA/Hibernate, PostgreSQL, Flyway, Maven</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1 sm:mt-0">
                    <a href="https://github.com/Vaibhav-0111" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 text-xs">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">Jul 2026 – Aug 2026</span>
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Built a user microservice with Spring Boot, Spring Data JPA and PostgreSQL using layered architecture (controller, service, repository), DTOs and Bean Validation.</li>
                  <li>Secured REST APIs with Spring Security: JWT login, custom auth filter, BCrypt password hashing and role-based access (@PreAuthorize, ADMIN-only delete).</li>
                  <li>Added centralized @RestControllerAdvice error handling and Flyway migrations.</li>
                </ul>
              </div>

              {/* Project 3 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Autonomous Enterprise Intelligence System</h3>
                    <p className="text-xs text-primary font-medium">Python, LangGraph, LangChain, GPT-4o, Qdrant, PostgreSQL, FastAPI, Streamlit, Docker</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1 sm:mt-0">
                    <a href="https://github.com/Vaibhav-0111/enterprise-agentic-rag" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 text-xs">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">Mar 2025</span>
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Created a LangGraph multi-agent system with 7 agents (Planner, Retriever, SQL, Analytics, Visualization, Explanation, Critic) that answers complex business questions from documents and databases.</li>
                  <li>Implemented RAG over 24,000+ chunks in Qdrant, a GPT-4o NL-to-SQL agent with live PostgreSQL execution, and Plotly chart generation.</li>
                  <li>Deployed with Docker Compose, FastAPI and Streamlit; traced agents with LangSmith and a Critic agent for hallucination detection (94% avg. confidence).</li>
                </ul>
              </div>

              {/* Project 4 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Agro – AI Crop Health & Stress Predictor</h3>
                    <p className="text-xs text-primary font-medium">Python, CNN, LSTM, ONNX Runtime, Gemini API, PyTorch</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1 sm:mt-0">
                    <a href="https://green-eye-tlbw.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 text-xs">
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">Oct 2025</span>
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Built a crop disease and stress prediction system using CNN + LSTM on PlantVillage (~54K images) and sensor time-series data, reaching 96.3% accuracy.</li>
                  <li>Deployed with ONNX Runtime for real-time inference, anomaly detection and crop recommendations.</li>
                  <li>Integrated Gemini API for conversational crop advisories and agricultural health insights.</li>
                </ul>
              </div>

              {/* Project 5 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">COVID-19 Variants Detection Analyzer</h3>
                    <p className="text-xs text-primary font-medium">Python, Pandas, NumPy, Plotly, Matplotlib, Seaborn, Scikit-learn, Streamlit</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1 sm:mt-0">
                    <a href="https://github.com/Vaibhav-0111/COVID-19-Detection-Analyzer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 text-xs">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">Jun 2025</span>
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Built a Streamlit analytics platform with interactive dashboards for SARS-CoV-2 variant evolution, lineage distribution and geographical spread.</li>
                  <li>Trained Random Forest, Logistic Regression and SVM models for lineage prediction; Random Forest reached 95.1% accuracy, 94.6% F1 and 0.97 ROC-AUC.</li>
                  <li>Engineered exploratory genomic data workflows with Pandas and visualized mutation spread across geographies using Plotly and Seaborn.</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Experience / Internships */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Experience
            </h2>
            <div className="ml-4 space-y-6">

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Cohortia Labs</h3>
                    <p className="text-primary font-medium">AI Engineer (Developer)</p>
                    <p className="text-xs text-muted-foreground">AI-based web development start-up | Supabase (PostgreSQL), Lovable, Cursor</p>
                  </div>
                  <span className="text-muted-foreground text-sm whitespace-nowrap">Jul 2025 – Jun 2026</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Delivered 5 client-ready, production-quality web apps, from requirement analysis and scalable backend design to deployment.</li>
                  <li>Built backend logic, authentication and secure API integrations on Supabase (PostgreSQL); achieved 99% uptime in testing and 30% faster response time.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Lovely Professional University</h3>
                    <p className="text-primary font-medium">Patent Analyst Trainee</p>
                  </div>
                  <span className="text-muted-foreground text-sm whitespace-nowrap">Mar 2025 – Dec 2025</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-sm">
                  <li>Conducted 40+ prior-art searches (IEEE, WIPO, Espacenet); delivered 30+ patentability reports.</li>
                  <li>Drafted patent specifications, claims and abstracts; evaluated 50+ competitor patents.</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Achievements & Certifications */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Achievements & Certifications
            </h2>
            <div className="ml-4 space-y-3 text-sm">
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="font-semibold text-foreground">🏆 Rank 1 — VirtuHack International Hackathon</span>
                <span className="text-muted-foreground text-xs">Top of 21k+ participants | 2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="font-semibold text-foreground">🥇 Rank 1 — Tech Synergy (Cipher Schools)</span>
                <span className="text-muted-foreground text-xs">Top of 5k+ participants | 2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="font-semibold text-foreground">🎯 Finalist — Smart India Hackathon (SIH 2025)</span>
                <span className="text-muted-foreground text-xs">Advanced from 10k+ participants | 2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="font-semibold text-foreground">🚀 Finalist — The Unstoppable Hackathon</span>
                <span className="text-muted-foreground text-xs">Unstop, 100,000+ participants | 2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="font-semibold text-foreground">⭐ Rank 5 — Code-a-haunt</span>
                <span className="text-muted-foreground text-xs">LPU, 15k+ participants | 2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="text-muted-foreground">Cloud Computing — IIT Madras</span>
                <span className="text-muted-foreground text-xs">2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="text-muted-foreground">Google IT Automation — Coursera</span>
                <span className="text-muted-foreground text-xs">2025</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-border/30">
                <span className="text-muted-foreground">Computational Theory: Language Principle & Finite Automata Theory — Infosys</span>
                <span className="text-muted-foreground text-xs">2025</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">Google Data Analytics — Coursera</span>
                <span className="text-muted-foreground text-xs">2024</span>
              </div>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Education
            </h2>
            <div className="ml-4 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Lovely Professional University, Phagwara</h3>
                  <p className="text-muted-foreground text-sm">B.Tech — Computer Science & Engineering</p>
                  <p className="text-xs text-primary font-medium mt-0.5">CGPA: 8.0</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Aug 2023 – Present</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Avadh Collegiate, Lucknow</h3>
                  <p className="text-muted-foreground text-sm">Class XII — Intermediate (PCM)</p>
                  <p className="text-xs text-primary font-medium mt-0.5">Score: 70%</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">2022</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Avadh Collegiate, Lucknow</h3>
                  <p className="text-muted-foreground text-sm">Class X — Matriculation</p>
                  <p className="text-xs text-primary font-medium mt-0.5">Score: 91%</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">2020</span>
              </div>
            </div>
          </section>

        </motion.div>
      </div>
    </div>
  );
}
