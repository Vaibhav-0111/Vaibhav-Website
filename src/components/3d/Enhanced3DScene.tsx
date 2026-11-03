import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { FloatingCube } from './FloatingCube';
import { EnhancedParticleField } from './EnhancedParticleField';
import { FloatingOrbs } from './FloatingOrbs';
import { HolographicCard } from './HolographicCard';
import { InteractiveSkillsOrb, Skill } from './InteractiveSkillsOrb';
import { ProjectShowcase3D } from './ProjectShowcase3D';
import { Suspense } from 'react';

interface Enhanced3DSceneProps {
  enableControls?: boolean;
  cameraPosition?: [number, number, number];
  mode?: 'hero' | 'skills' | 'projects' | 'about';
  skills?: Skill[];
  projects?: Array<{title: string; description: string; tech: string[]; color: string}>;
}

export const Enhanced3DScene = ({ 
  enableControls = false, 
  cameraPosition = [0, 0, 8],
  mode = 'hero',
  skills = [],
  projects = []
}: Enhanced3DSceneProps) => {
  
  const defaultSkills: Skill[] = [
    { name: 'Java', level: 5, category: 'languages' },
    { name: 'Spring Boot', level: 5, category: 'backend' },
    { name: 'Python', level: 5, category: 'languages' },
    { name: 'PostgreSQL', level: 5, category: 'database' },
    { name: 'Kafka', level: 4, category: 'database' },
    { name: 'Redis', level: 4, category: 'database' },
    { name: 'Docker', level: 4, category: 'tools' },
    { name: 'LangChain', level: 4, category: 'aiml' },
  ];

  const defaultProjects = [
    {
      title: 'Reliable Webhook\nDelivery Service',
      description: 'Multi-tenant leased job queue webhook delivery service with HMAC-SHA256 and at-least-once delivery.',
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      color: '#38bdf8'
    },
    {
      title: 'NimbusCart\nUser Service',
      description: 'Microservice with JWT authentication, role-based access control, and Flyway migrations.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT'],
      color: '#34d399'
    },
    {
      title: 'Agro-AI',
      description: 'Crop disease prediction with CNN + LSTM and ONNX Runtime inference.',
      tech: ['Python', 'CNN-LSTM', 'ONNX', 'Gemini API'],
      color: '#64ffda'
    }
  ];

  const skillsData = skills.length > 0 ? skills : defaultSkills;
  const projectsData = projects.length > 0 ? projects : defaultProjects;

  return (
    <Canvas className="w-full h-full">
      <PerspectiveCamera makeDefault position={cameraPosition} fov={75} />
      
      {enableControls && <OrbitControls enablePan={false} enableZoom={true} maxDistance={15} minDistance={3} />}
      
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#64ffda" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#a855f7" />
      <pointLight position={[0, 10, -10]} intensity={0.6} color="#ff6b9d" />
      <spotLight position={[0, 20, 0]} angle={0.3} penumbra={1} intensity={1} color="#ffffff" />
      
      <Environment preset="night" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Suspense fallback={null}>
        {mode === 'hero' && (
          <>
            <FloatingCube />
            <EnhancedParticleField count={4000} interactive={true} />
            <FloatingOrbs />
            
            {/* Holographic welcome cards */}
            <HolographicCard 
              text="Backend Developer" 
              position={[-3, 2, -2]} 
              color="#38bdf8" 
              delay={0}
            />
            <HolographicCard 
              text="Java & Spring Boot" 
              position={[3, -1, -1]} 
              color="#34d399" 
              delay={1}
            />
            <HolographicCard 
              text="AI/ML Engineer" 
              position={[0, -3, -3]} 
              color="#a855f7" 
              delay={2}
            />
          </>
        )}
        
        {mode === 'skills' && (
          <>
            <InteractiveSkillsOrb skills={skillsData} />
            <EnhancedParticleField count={2000} interactive={true} color="#64ffda" speed={0.01} />
          </>
        )}
        
        {mode === 'projects' && (
          <>
            <ProjectShowcase3D projects={projectsData} onSelect={() => {}} selected={null} />
            <EnhancedParticleField count={1500} interactive={true} color="#a855f7" speed={0.015} />
          </>
        )}
        
        {mode === 'about' && (
          <>
            <FloatingOrbs />
            <EnhancedParticleField count={3000} interactive={true} />
            
            {/* Achievement timeline in 3D */}
            <HolographicCard 
              text="Global Hackathon Winner" 
              position={[-2, 3, 0]} 
              color="#64ffda" 
            />
            <HolographicCard 
              text="Backend Architect" 
              position={[2, 1, 0]} 
              color="#a855f7" 
            />
            <HolographicCard 
              text="Patent Analyst Trainee" 
              position={[0, -1, 0]} 
              color="#ff6b9d" 
            />
          </>
        )}
      </Suspense>
    </Canvas>
  );
};
