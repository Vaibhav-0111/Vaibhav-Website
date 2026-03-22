import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

interface Project {
  title: string;
  description: string;
  tech: string[];
  color: string;
}

interface ProjectShowcase3DProps {
  projects: Project[];
  onSelect: (index: number | null) => void;
  selected: number | null;
}

export const ProjectShowcase3D = ({ projects, onSelect, selected }: ProjectShowcase3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    // Slow ambient rotation only when nothing selected
    if (selected === null) {
      groupRef.current.rotation.y = time * 0.06;
    }

    groupRef.current.children.forEach((child, index) => {
      if (child instanceof THREE.Group) {
        const isSelected = selected === index;
        const isHovered = hovered === index;
        const targetScale = isSelected ? 1.3 : isHovered ? 1.12 : 1;
        child.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        child.position.y += (Math.sin(time * 0.8 + index * 1.5) * 0.004);
        if (isSelected) {
          child.rotation.y += 0.012;
        }
      }
    });
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => {
        const angle = (index / projects.length) * Math.PI * 2;
        const radius = 3.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isSelected = selected === index;
        const isHovered = hovered === index;

        return (
          <group
            key={project.title}
            position={[x, (index % 2 === 0 ? 0.8 : -0.8), z]}
            onClick={(e) => { e.stopPropagation(); onSelect(isSelected ? null : index); }}
            onPointerEnter={() => { setHovered(index); document.body.style.cursor = 'pointer'; }}
            onPointerLeave={() => { setHovered(null); document.body.style.cursor = 'default'; }}
          >
            {/* Main cube */}
            <RoundedBox args={[2.2, 2.2, 2.2]} radius={0.12} smoothness={4}>
              <meshStandardMaterial
                color={project.color}
                emissive={project.color}
                emissiveIntensity={isSelected ? 0.35 : isHovered ? 0.2 : 0.07}
                metalness={0.85}
                roughness={0.15}
                transparent
                opacity={isSelected ? 0.95 : 0.82}
              />
            </RoundedBox>

            {/* Wireframe overlay for selected */}
            {isSelected && (
              <RoundedBox args={[2.26, 2.26, 2.26]} radius={0.12} smoothness={4}>
                <meshBasicMaterial color={project.color} wireframe transparent opacity={0.25} />
              </RoundedBox>
            )}

            {/* Title above cube */}
            <Text
              position={[0, 1.55, 0]}
              fontSize={0.18}
              color={isSelected || isHovered ? '#ffffff' : '#cccccc'}
              anchorX="center"
              anchorY="middle"
              maxWidth={3.5}
              outlineWidth={0.02}
              outlineColor="#000000"
            >
              {project.title}
            </Text>

            {/* Bottom tech pills */}
            {project.tech.slice(0, 3).map((tech, ti) => (
              <mesh key={tech} position={[(ti - 1) * 0.9, -1.45, 0.6]}>
                <boxGeometry args={[0.75, 0.22, 0.08]} />
                <meshBasicMaterial color={project.color} transparent opacity={isHovered || isSelected ? 0.7 : 0.35} />
              </mesh>
            ))}

            {/* Orbiting ring on hover/select */}
            {(isHovered || isSelected) && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.7, 1.78, 64]} />
                <meshBasicMaterial color={project.color} transparent opacity={0.4} side={THREE.DoubleSide} />
              </mesh>
            )}

            {/* Corner glow particles */}
            {[[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]].map(([cx,cy,cz], pi) => (
              <mesh key={pi} position={[cx * 1.1, cy * 1.1, cz * 1.1]}>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshBasicMaterial color={project.color} transparent opacity={isSelected ? 0.9 : 0.4} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};
