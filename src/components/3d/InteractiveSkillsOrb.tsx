import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';

interface Skill {
  name: string;
  level: number;
  category: 'languages' | 'frameworks' | 'tools';
}

interface InteractiveSkillsOrbProps {
  skills: Skill[];
}

export const InteractiveSkillsOrb = ({ skills }: InteractiveSkillsOrbProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillPositions = useMemo(() => {
    return skills.map((_, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      const radius = 3.5;
      
      return [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ] as [number, number, number];
    });
  }, [skills]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Slow gentle rotation
    groupRef.current.rotation.y = time * 0.08;
    groupRef.current.rotation.x = Math.sin(time * 0.04) * 0.08;
    
    // Subtle mouse interaction
    const mouseInfluence = 0.3;
    groupRef.current.rotation.y += mouse.x * mouseInfluence;
    groupRef.current.rotation.x += mouse.y * mouseInfluence;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'languages': return '#64ffda';
      case 'frameworks': return '#a855f7';
      case 'tools': return '#ff6b9d';
      default: return '#ffffff';
    }
  };

  return (
    <group ref={groupRef}>
      {/* Central core */}
      <Sphere args={[0.4, 32, 32]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#a855f7"
          emissiveIntensity={0.15}
          transparent
          opacity={0.15}
          wireframe
        />
      </Sphere>
      
      {/* Skill nodes */}
      {skills.map((skill, index) => {
        const position = skillPositions[index];
        const isHovered = hoveredSkill === skill.name;
        const color = getCategoryColor(skill.category);
        const sphereSize = 0.18 + skill.level * 0.05;
        
        return (
          <group key={skill.name} position={position}>
            {/* Skill sphere */}
            <Sphere 
              args={[sphereSize, 16, 16]}
              onPointerEnter={() => setHoveredSkill(skill.name)}
              onPointerLeave={() => setHoveredSkill(null)}
            >
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isHovered ? 0.5 : 0.2}
                metalness={0.6}
                roughness={0.3}
              />
            </Sphere>
            
            {/* Always-visible skill label */}
            <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
              <Text
                position={[0, -(sphereSize + 0.22), 0]}
                fontSize={isHovered ? 0.24 : 0.18}
                color={isHovered ? '#ffffff' : color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.025}
                outlineColor="#000000"
                maxWidth={2}
              >
                {skill.name}
              </Text>
            </Billboard>

            {/* Hovered detail */}
            {isHovered && (
              <Billboard follow={true}>
                <Text
                  position={[0, (sphereSize + 0.3), 0]}
                  fontSize={0.14}
                  color="#ffffff"
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.015}
                  outlineColor="#000000"
                >
                  {'★'.repeat(skill.level)}
                </Text>
              </Billboard>
            )}

            {/* Glow ring on hover */}
            {isHovered && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[sphereSize + 0.08, sphereSize + 0.12, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.6} side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
      
      {/* Category rings */}
      {['languages', 'frameworks', 'tools'].map((category, index) => (
        <mesh key={category} rotation={[Math.PI / 2, 0, index * 0.3]}>
          <ringGeometry args={[2.2 + index * 0.6, 2.25 + index * 0.6, 64]} />
          <meshBasicMaterial
            color={getCategoryColor(category)}
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};
