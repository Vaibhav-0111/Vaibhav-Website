import { motion } from 'framer-motion';
import { Award, Trophy, ExternalLink } from 'lucide-react';
import { Badge } from '../ui/badge';

const certifications = [
  { name: "Cloud Computing", issuer: "IIT Madras", date: "Aug '25", link: "https://drive.google.com/file/d/1Efx9yN8EjwMhFxb_rJ6BD7JvbN7etxUh/view" },
  { name: "Google IT Automation", issuer: "Coursera", date: "Aug '25", link: "https://www.coursera.org/account/accomplishments/verify/4BDBLTCHMOCX" },
  { name: "Computational Theory: Language Principle & Finite Automata", issuer: "Infosys", date: "Jul '25", link: "https://drive.google.com/file/d/1FvYVi5BX0gVExSZy6vhRfDYUuhCHv_Yz/view" },
  { name: "Google Data Analytics", issuer: "Coursera", date: "Dec '24", link: "https://www.coursera.org/account/accomplishments/professional-cert/5B4CINSYZYO8" },
  { name: "Google IT Support", issuer: "Coursera", date: "Jun '24", link: "https://www.coursera.org/account/accomplishments/professional-cert/JBK2XV8CW0R9" },
];

const achievements = [
  { title: "Global Rank 1 – Virtu Hack International Hackathon", detail: "Secured Rank 1 among 21,000+ participants by building an AI-based solution.", date: "Oct '25", color: "#FFD700", icon: "🏆" },
  { title: "Smart India Hackathon (SIH 2025) Finalist", detail: "Among 10,000+ participants in the internal round of SIH.", date: "Nov '25", color: "#06B6D4", icon: "🎯" },
  { title: "The Unstoppable Hackathon Finalist", detail: "Among 1 Lakh+ participants in the virtual round held on UnStop.", date: "Nov '25", color: "#a855f7", icon: "🚀" },
  { title: "Secured Rank 1 – Tech Synergy by Cipher Schools", detail: "Among 5,000+ participants.", date: "Jul '25", color: "#FFD700", icon: "🥇" },
  { title: "Secured Rank 5 – Code-a-haunt by LPU", detail: "Among 15,000+ participants.", date: "Jul '25", color: "#ff6b9d", icon: "⭐" },
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Certifications */}
        <motion.div className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-4">Certifications</h2>
          <p className="text-muted-foreground text-lg">Verified credentials from top platforms</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {certifications.map((cert, index) => (
            <motion.a key={index} href={cert.link} target="_blank" rel="noopener noreferrer"
              className="glass p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 group block"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
            >
              <div className="flex items-start justify-between mb-3">
                <Award className="w-8 h-8 text-primary" />
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm leading-snug">{cert.name}</h3>
              <p className="text-primary text-xs mb-1">{cert.issuer}</p>
              <p className="text-muted-foreground text-xs">{cert.date}</p>
            </motion.a>
          ))}
        </div>

        {/* Achievements */}
        <motion.div className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-4">Achievements</h2>
          <p className="text-muted-foreground text-lg">Hackathons, competitions & milestones</p>
        </motion.div>

        <div className="space-y-6">
          {achievements.map((ach, index) => (
            <motion.div key={index}
              className="glass p-6 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-300"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01, y: -2 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{ach.icon}</div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                    <h3 className="font-bold text-foreground text-lg" style={{ color: ach.color }}>{ach.title}</h3>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{ach.date}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{ach.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
