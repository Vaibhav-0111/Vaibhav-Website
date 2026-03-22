import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { ExperienceOrb } from '../3d/ExperienceOrb';
import { Badge } from '../ui/badge';
import { Building, Calendar, MapPin, ExternalLink } from 'lucide-react';

const experiences = [
  {
    company: "Lovely Professional University",
    role: "Patent Analyst Trainee",
    duration: "Mar '25 – Present",
    location: "Phagwara, Punjab · On-site",
    description: "Conducted comprehensive prior art searches and patentability assessments using scientific literature, patent databases, and technology disclosures to determine novelty and inventive step. Drafted complete patent documentation including specifications, claims, abstracts, and technical descriptions aligned with IP laws. Supported IP strategy and portfolio development by analyzing technology trends and competitor patents.",
    skills: ["MS Word", "IPR Rules", "Patent Laws", "IP Strategy"],
    color: "#8B5CF6",
    position: [-3, 0, 0] as [number, number, number],
    type: "Part-time",
    link: "https://drive.google.com/file/d/13kmUYYfv6cLOuw-qNLDiKR-AN3V_Lh33/view"
  },
  {
    company: "FreeLancing — AI StartUp",
    role: "Frontend Developer",
    duration: "Jul '24 – Aug '24",
    location: "India · Remote",
    description: "Delivered 4–5 production-quality websites at an AI-based web development startup. Built responsive frontends using Lovable and integrated backend logic with Cursor, ensuring efficient Agile/SDLC-compliant system development. Managed real-time databases, authentication, and secure API integration using Supabase.",
    skills: ["Lovable", "Supabase", "Cursor", "FastAPI", "Real-Time Data", "AI-Driven Architecture"],
    color: "#06B6D4",
    position: [3, 0, 0] as [number, number, number],
    type: "Freelance",
    link: ""
  }
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background"></div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
          >
            Professional Experience
          </motion.h2>
          <motion.p className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}
          >
            Journey through my professional growth and achievements
          </motion.p>
        </motion.div>

        {/* 3D Orbs */}
        <motion.div className="h-96 mb-16 rounded-2xl overflow-hidden glass"
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} />
            {experiences.map((exp, index) => (
              <ExperienceOrb key={index} position={exp.position} company={exp.company}
                role={exp.role} duration={exp.duration} location={exp.location}
                description={exp.description} color={exp.color} scale={1.2} />
            ))}
          </Canvas>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div key={index}
              className="glass p-8 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }} whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{exp.company}</h3>
                  <p className="text-lg font-semibold text-foreground mb-1">{exp.role}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="mb-2">{exp.type}</Badge>
                    {exp.link && (
                      <a href={exp.link} target="_blank" rel="noopener noreferrer"
                        className="text-primary hover:text-primary/70 transition-colors mb-2">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
                <motion.div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${exp.color}20` }}
                  whileHover={{ scale: 1.1, rotate: 360 }} transition={{ duration: 0.5 }}
                >
                  <Building className="w-8 h-8" style={{ color: exp.color }} />
                </motion.div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" /><span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" /><span>{exp.location}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.1 }} whileHover={{ scale: 1.05 }}
                  >
                    <Badge variant="outline" className="text-xs">{skill}</Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">2+</div>
            <div className="text-sm text-muted-foreground">Roles</div>
          </div>
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground">Websites Delivered</div>
          </div>
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">8.00</div>
            <div className="text-sm text-muted-foreground">CGPA @ LPU</div>
          </div>
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground">Achievements</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
