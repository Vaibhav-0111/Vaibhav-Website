import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';

export type SkillCategory = 'languages' | 'backend' | 'database' | 'tools' | 'aiml' | 'frameworks';

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

interface InteractiveSkillsOrbProps {
  skills: Skill[];
}

// Synaptic dependency relationships between skills
const skillRelations: Record<string, string[]> = {
  'Java': ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Kafka', 'JUnit', 'SQL'],
  'Spring Boot': ['Java', 'Spring Security', 'Spring Data JPA', 'REST APIs', 'PostgreSQL', 'Kafka', 'Redis', 'Docker', 'Flyway', 'JUnit'],
  'Spring Security': ['Spring Boot', 'Java', 'REST APIs'],
  'Spring Data JPA': ['Spring Boot', 'PostgreSQL', 'SQL', 'Flyway'],
  'PostgreSQL': ['Spring Data JPA', 'Spring Boot', 'SQL', 'Flyway', 'Supabase', 'Kafka', 'Redis'],
  'Kafka': ['Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
  'Redis': ['Spring Boot', 'Kafka', 'PostgreSQL'],
  'Docker': ['Spring Boot', 'Kafka', 'PostgreSQL', 'FastAPI', 'Testcontainers', 'Git & GitHub'],
  'Python': ['LangChain', 'LangGraph', 'RAG', 'FastAPI', 'Pandas', 'Scikit-learn', 'SQL'],
  'LangChain': ['Python', 'LangGraph', 'RAG', 'FastAPI'],
  'LangGraph': ['LangChain', 'Python', 'RAG', 'FastAPI'],
  'RAG': ['LangChain', 'LangGraph', 'Python', 'FastAPI', 'PostgreSQL'],
  'FastAPI': ['Python', 'Docker', 'REST APIs', 'LangChain'],
  'SQL': ['PostgreSQL', 'Spring Data JPA', 'Java', 'Python', 'Supabase'],
  'C++': ['Java', 'Python', 'SQL'],
  'JavaScript': ['FastAPI', 'REST APIs'],
  'JUnit': ['Spring Boot', 'Java', 'Testcontainers'],
  'Testcontainers': ['JUnit', 'Docker', 'PostgreSQL', 'Spring Boot'],
  'Pandas': ['Python', 'Scikit-learn', 'SQL'],
  'Scikit-learn': ['Python', 'Pandas', 'RAG'],
  'Supabase': ['PostgreSQL', 'REST APIs', 'SQL'],
  'Flyway': ['PostgreSQL', 'Spring Data JPA', 'Spring Boot'],
  'REST APIs': ['Spring Boot', 'Spring Security', 'FastAPI', 'Supabase'],
  'Git & GitHub': ['Docker', 'Java', 'Python', 'Spring Boot'],
};

export const InteractiveSkillsOrb = ({ skills }: InteractiveSkillsOrbProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const pulseGroupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Compute 3D Fibonacci sphere distribution positions
  const { skillPositions, nameToIndex } = useMemo(() => {
    const posMap: [number, number, number][] = [];
    const indexMap: Record<string, number> = {};

    skills.forEach((skill, index) => {
      indexMap[skill.name] = index;
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      const radius = 5.2;

      posMap.push([
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ]);
    });

    return { skillPositions: posMap, nameToIndex: indexMap };
  }, [skills]);

  // Compute neural network connection lines
  const { lines, connectedToHovered } = useMemo(() => {
    const activeNeighbors = new Set<string>();
    if (hoveredSkill && skillRelations[hoveredSkill]) {
      skillRelations[hoveredSkill].forEach((s) => activeNeighbors.add(s));
    }

    const allLines: Array<{
      from: [number, number, number];
      to: [number, number, number];
      fromName: string;
      toName: string;
      isActive: boolean;
    }> = [];

    const processedPairs = new Set<string>();

    skills.forEach((skillA) => {
      const related = skillRelations[skillA.name] || [];
      related.forEach((neighborName) => {
        if (nameToIndex[neighborName] !== undefined) {
          const pairKey = [skillA.name, neighborName].sort().join('--');
          if (!processedPairs.has(pairKey)) {
            processedPairs.add(pairKey);
            const posA = skillPositions[nameToIndex[skillA.name]];
            const posB = skillPositions[nameToIndex[neighborName]];
            const isActive =
              hoveredSkill === skillA.name ||
              hoveredSkill === neighborName ||
              (activeNeighbors.has(skillA.name) && activeNeighbors.has(neighborName));

            allLines.push({
              from: posA,
              to: posB,
              fromName: skillA.name,
              toName: neighborName,
              isActive,
            });
          }
        }
      });
    });

    return { lines: allLines, connectedToHovered: activeNeighbors };
  }, [skills, skillPositions, nameToIndex, hoveredSkill]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Ambient rotation
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.x = Math.sin(time * 0.025) * 0.05;

    // Gentle mouse influence
    const mouseInfluence = 0.22;
    groupRef.current.rotation.y += mouse.x * mouseInfluence;
    groupRef.current.rotation.x += mouse.y * mouseInfluence;

    // Animate synaptic pulse particles along active connection lines
    if (pulseGroupRef.current && hoveredSkill) {
      const activeLines = lines.filter((l) => l.fromName === hoveredSkill || l.toName === hoveredSkill);
      pulseGroupRef.current.children.forEach((child, i) => {
        const line = activeLines[i % (activeLines.length || 1)];
        if (line) {
          const speed = 1.4;
          const t = (time * speed + i * 0.22) % 1;
          const fromVec = line.fromName === hoveredSkill ? line.from : line.to;
          const toVec = line.fromName === hoveredSkill ? line.to : line.from;

          child.position.set(
            THREE.MathUtils.lerp(fromVec[0], toVec[0], t),
            THREE.MathUtils.lerp(fromVec[1], toVec[1], t),
            THREE.MathUtils.lerp(fromVec[2], toVec[2], t)
          );
        }
      });
    }
  });

  const getCategoryColor = (category: SkillCategory) => {
    switch (category) {
      case 'languages': return '#64ffda';
      case 'backend': return '#a855f7';
      case 'database': return '#38bdf8';
      case 'tools': return '#ff6b9d';
      case 'aiml': return '#fbbf24';
      case 'frameworks': return '#a855f7';
      default: return '#ffffff';
    }
  };

  return (
    <group ref={groupRef}>
      {/* Central Cyber Brain Core */}
      <Sphere args={[0.55, 32, 32]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#a855f7"
          emissiveIntensity={hoveredSkill ? 0.35 : 0.15}
          transparent
          opacity={0.15}
          wireframe
        />
      </Sphere>

      {/* 3D Neural Synapse Connection Lines */}
      {lines.map((line, idx) => {
        const points = useMemo(() => [new THREE.Vector3(...line.from), new THREE.Vector3(...line.to)], [line.from, line.to]);
        const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);
        const isHoveredLine = hoveredSkill && (line.fromName === hoveredSkill || line.toName === hoveredSkill);

        return (
          <line key={idx} geometry={geometry}>
            <lineBasicMaterial
              color={isHoveredLine ? '#64ffda' : line.isActive ? '#a855f7' : '#ffffff'}
              transparent
              opacity={isHoveredLine ? 0.95 : hoveredSkill ? 0.04 : 0.14}
              linewidth={isHoveredLine ? 2 : 1}
            />
          </line>
        );
      })}

      {/* Synaptic Energy Pulse Particles (shooting sparks along lines) */}
      {hoveredSkill && (
        <group ref={pulseGroupRef}>
          {Array.from({ length: 12 }).map((_, i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.075, 8, 8]} />
              <meshBasicMaterial color="#64ffda" />
            </mesh>
          ))}
        </group>
      )}

      {/* Skill Nodes */}
      {skills.map((skill, index) => {
        const position = skillPositions[index];
        const isHovered = hoveredSkill === skill.name;
        const isConnected = connectedToHovered.has(skill.name);
        const color = getCategoryColor(skill.category);
        const sphereSize = (0.20 + skill.level * 0.04) * (isHovered ? 1.3 : isConnected ? 1.15 : 1);

        return (
          <group key={skill.name} position={position}>
            {/* Skill Node Sphere */}
            <Sphere
              args={[sphereSize, 16, 16]}
              onPointerEnter={() => setHoveredSkill(skill.name)}
              onPointerLeave={() => setHoveredSkill(null)}
            >
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isHovered ? 0.85 : isConnected ? 0.55 : 0.28}
                metalness={0.7}
                roughness={0.2}
              />
            </Sphere>

            {/* Neural aura ring for connected skills */}
            {(isHovered || isConnected) && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[sphereSize + 0.08, sphereSize + 0.15, 32]} />
                <meshBasicMaterial
                  color={isHovered ? '#ffffff' : color}
                  transparent
                  opacity={isHovered ? 0.8 : 0.45}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}

            {/* Prominent Billboard Text */}
            <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
              <Text
                position={[0, -(sphereSize + 0.32), 0]}
                fontSize={isHovered ? 0.40 : isConnected ? 0.34 : 0.30}
                color={isHovered ? '#ffffff' : isConnected ? '#e2e8f0' : color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.038}
                outlineColor="#000000"
                maxWidth={3.2}
                lineHeight={1.2}
              >
                {skill.name}
              </Text>
            </Billboard>

            {/* Hovered Mastery Stars */}
            {isHovered && (
              <Billboard follow={true}>
                <Text
                  position={[0, (sphereSize + 0.38), 0]}
                  fontSize={0.24}
                  color="#ffffff"
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.025}
                  outlineColor="#000000"
                >
                  {'★'.repeat(skill.level)}
                </Text>
              </Billboard>
            )}
          </group>
        );
      })}

      {/* Ambient Category Rings */}
      {(['languages', 'backend', 'database', 'tools', 'aiml'] as SkillCategory[]).map((category, index) => (
        <mesh key={category} rotation={[Math.PI / 2, 0, index * 0.28]}>
          <ringGeometry args={[2.8 + index * 0.6, 2.85 + index * 0.6, 64]} />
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
