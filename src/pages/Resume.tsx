import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Mail, Linkedin, Github, Phone } from 'lucide-react';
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
            className="gap-2 bg-primary"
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
          className="bg-card rounded-lg shadow-lg p-8 md:p-12 print:shadow-none print:p-8"
          id="resume-content"
        >
          {/* Header */}
          <div className="border-b border-border pb-6 mb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Vaibhav Tripathi</h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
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

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Skills
            </h2>
            <div className="ml-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div><span className="font-semibold text-foreground">Languages:</span><span className="text-muted-foreground ml-2">C++, Python, Java, SQL</span></div>
              <div><span className="font-semibold text-foreground">Frameworks:</span><span className="text-muted-foreground ml-2">NumPy, Matplotlib & Seaborn, Pandas, Scikit-learn, LangChain, LangGraph</span></div>
              <div><span className="font-semibold text-foreground">Tools / Platforms:</span><span className="text-muted-foreground ml-2">MySQL, VS Code, Jupyter Notebook, Docker, Streamlit, FastAPI, GitHub, Git, Power BI</span></div>
              <div><span className="font-semibold text-foreground">Soft Skills:</span><span className="text-muted-foreground ml-2">Problem-Solving, Team Player, Adaptability, Team Collaboration, Communication</span></div>
            </div>
          </section>

          {/* Internship */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Internship
            </h2>
            <div className="ml-4 space-y-6">

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Lovely Professional University</h3>
                    <p className="text-primary font-medium">Patent Analyst Trainee</p>
                  </div>
                  <span className="text-muted-foreground text-sm whitespace-nowrap">Mar '25 – Present</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Conducted comprehensive prior art searches and patentability assessments using scientific literature, patent databases, and technology disclosures to determine novelty and inventive step of proposed inventions.</li>
                  <li>Drafted complete patent documentation, including specifications, claims, abstracts, and technical descriptions, ensuring alignment with IP laws, technical standards, and institutional guidelines.</li>
                  <li>Supported IP strategy and portfolio development by analyzing technology trends, competitor patents, and innovation landscapes, contributing to stronger institutional patent quality and research-driven decision-making.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: MS Word, IPR Rules, Patent Laws</p>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">FreeLancing — AI StartUp</h3>
                    <p className="text-primary font-medium">Frontend Developer</p>
                  </div>
                  <span className="text-muted-foreground text-sm whitespace-nowrap">Jul '24 – Aug '24</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Delivered 4–5 production-quality websites at an AI-based web development startup by applying AI-assisted, scalable development to meet client needs and reduce performance bottlenecks.</li>
                  <li>Built responsive frontends using Lovable and integrated backend logic with Cursor, ensuring efficient, Agile/SDLC-compliant system development.</li>
                  <li>Managed real-time databases, authentication, and secure API integration using Supabase, enabling dynamic data synchronization and reliable deployments.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: Lovable, Supabase, Cursor, Real-Time Data Integration, AI-Driven Website Architecture</p>
              </div>

            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Projects
            </h2>
            <div className="ml-4 space-y-6">

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Autonomous Enterprise Intelligence System</h3>
                    <a href="https://github.com/Vaibhav-0111/enterprise-agentic-rag" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">GitHub</a>
                  </div>
                  <span className="text-muted-foreground text-sm">Mar '25</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Designed a 7-agent LangGraph pipeline — Planner, Retriever, SQL, Analytics, Visualization, Explanation, and Critic — to autonomously answer complex business questions via document retrieval, database querying, and insight generation.</li>
                  <li>Built a RAG pipeline with Qdrant embedding 24,000+ document chunks and a natural language to SQL agent using GPT-4o with live PostgreSQL execution and automated Plotly chart generation.</li>
                  <li>Deployed via Docker Compose with a FastAPI backend and Streamlit UI; integrated LangSmith tracing and a Critic agent for hallucination detection, achieving 94% average output confidence.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: Python, LangGraph, LangChain, GPT-4o, Qdrant, PostgreSQL, FastAPI, Streamlit, Docker</p>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Agro-AI</h3>
                    <a href="https://green-eye-tlbw.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">GitHub / Live</a>
                  </div>
                  <span className="text-muted-foreground text-sm">Oct '25</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Built an AI-powered remote sensing pipeline to monitor crop health, soil conditions, and pest risks using multispectral and hyperspectral imagery combined with ground-sensor data.</li>
                  <li>Processed Sentinel, Landsat, and Indian Pines datasets using CNN–LSTM models to detect crop stress, pest outbreaks, anomalies, and enable multi-source fusion with 3D visual dashboards and real-time alerts.</li>
                  <li>Developed an ML-driven early warning system for crop monitoring and precision agriculture using satellite imagery and sensor data.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: HTML, CSS, JavaScript, Machine Learning, Python</p>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">NEONLIB — Secure Library Management System</h3>
                    <a href="https://github.com/Vaibhav-0111/neonlib" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">GitHub</a>
                  </div>
                  <span className="text-muted-foreground text-sm">Jan '26</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Built a modular full-stack Library Management System with an 8-table relational schema and strict 3-layer MVC architecture (app → services → database), enabling fast CRUD operations and structured DB management.</li>
                  <li>Applied DSA concepts including Linear Search O(n), hash-based lookups O(1), and Timsort O(n log n) to optimize book search, session management, and top-borrowed rankings.</li>
                  <li>Used SHA-256 hashing and parameterized SQL queries to implement secure authentication preventing SQL injection; includes role-based access, fine tracking, wishlist, star ratings, and in-app notifications.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: Python, Streamlit, SQLite, SHA-256, DSA, MVC Architecture</p>
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">COVID-19 Variants Detection Analyzer</h3>
                    <a href="https://github.com/Vaibhav-0111/COVID-19-Detection-Analyzer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">GitHub</a>
                  </div>
                  <span className="text-muted-foreground text-sm">Jun '25</span>
                </div>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Established a data-driven system to analyze global COVID-19 variant patterns, transmission behavior, and infection outcomes using large-scale genomic and epidemiological data.</li>
                  <li>Preprocessed genomic data using Pandas and NumPy; applied Logistic Regression, Random Forest, and SVM to classify variants and predict infection severity, visualized via Matplotlib and Seaborn.</li>
                  <li>Generated accurate classifications and actionable insights on severity, transmission dynamics, and regional spread trends, improving predictive understanding of emerging variants.</li>
                </ul>
                <p className="text-xs text-primary/70 mt-2">Tech: Python, Pandas, NumPy, Scikit-learn</p>
              </div>

            </div>
          </section>

          {/* Training */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Training
            </h2>
            <div className="ml-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-foreground">CSE Pathshala – Advanced Python for ML & AI</h3>
                <span className="text-muted-foreground text-sm whitespace-nowrap">Jun '25 – Jul '25</span>
              </div>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Completed Summer Training Internship at CSE Pathshala with focus on logic building, programming, and Advanced Machine Learning Concepts.</li>
                <li>Developed strong problem-solving and machine learning concept thinking through hands-on practice in Python.</li>
                <li>Strengthened foundational ML skills and applied Python concepts to build various ML models.</li>
              </ul>
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Certifications
            </h2>
            <ul className="ml-4 space-y-2 text-muted-foreground">
              <li className="flex justify-between"><a href="https://drive.google.com/file/d/1Efx9yN8EjwMhFxb_rJ6BD7JvbN7etxUh/view" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Cloud Computing — IIT Madras</a><span className="text-sm">Aug '25</span></li>
              <li className="flex justify-between"><a href="https://www.coursera.org/account/accomplishments/verify/4BDBLTCHMOCX" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google IT Automation — Coursera</a><span className="text-sm">Aug '25</span></li>
              <li className="flex justify-between"><a href="https://drive.google.com/file/d/1FvYVi5BX0gVExSZy6vhRfDYUuhCHv_Yz/view" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Computational Theory: Language Principle & Finite Automata — Infosys</a><span className="text-sm">Jul '25</span></li>
              <li className="flex justify-between"><a href="https://www.coursera.org/account/accomplishments/professional-cert/5B4CINSYZYO8" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Data Analytics — Coursera</a><span className="text-sm">Dec '24</span></li>
              <li className="flex justify-between"><a href="https://www.coursera.org/account/accomplishments/professional-cert/JBK2XV8CW0R9" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google IT Support — Coursera</a><span className="text-sm">Jun '24</span></li>
            </ul>
          </section>

          {/* Achievements */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="text-primary">●</span>Achievements
            </h2>
            <div className="ml-4 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">🏆 Global Rank 1 – Virtu Hack International Hackathon</h3>
                  <p className="text-muted-foreground text-sm">Secured Rank 1 among 21,000+ participants by building an AI-based solution.</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Oct '25</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">🎯 Smart India Hackathon (SIH 2025) Finalist</h3>
                  <p className="text-muted-foreground text-sm">Among 10,000+ participants in the internal round of SIH.</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Nov '25</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">🚀 The Unstoppable Hackathon Finalist</h3>
                  <p className="text-muted-foreground text-sm">Among 1 Lakh+ participants in the virtual round held on UnStop.</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Nov '25</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">🥇 Secured Rank 1 – Tech Synergy by Cipher Schools</h3>
                  <p className="text-muted-foreground text-sm">Among 5,000+ participants.</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Jul '25</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">⭐ Secured Rank 5 – Code-a-haunt by LPU</h3>
                  <p className="text-muted-foreground text-sm">Among 15,000+ participants.</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Jul '25</span>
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
                  <h3 className="text-xl font-semibold text-foreground">Lovely Professional University</h3>
                  <p className="text-muted-foreground">B.Tech – Computer Science and Engineering · CGPA: 8.00</p>
                  <p className="text-xs text-muted-foreground">Phagwara, Punjab</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Aug '21 – Present</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Avadh Collegiate</h3>
                  <p className="text-muted-foreground">Intermediate · PCM · 70%</p>
                  <p className="text-xs text-muted-foreground">Lucknow, Uttar Pradesh</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Apr '21 – Mar '22</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Avadh Collegiate</h3>
                  <p className="text-muted-foreground">Matriculation · 91%</p>
                  <p className="text-xs text-muted-foreground">Lucknow, Uttar Pradesh</p>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap ml-4">Apr '19 – Mar '20</span>
              </div>
            </div>
          </section>

        </motion.div>
      </div>
    </div>
  );
}
