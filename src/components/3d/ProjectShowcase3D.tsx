import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text, Billboard } from '@react-three/drei';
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
  const scanPlaneRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    
    // Smooth gentle ambient rotation when no project is actively selected
    if (selected === null) {
      groupRef.current.rotation.y = time * 0.05;
    }

    groupRef.current.children.forEach((child, index) => {
      if (child instanceof THREE.Group) {
        const isSelected = selected === index;
        const isHovered = hovered === index;
        const targetScale = isSelected ? 1.3 : isHovered ? 1.14 : 1;
        child.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

        // Anti-gravity levitation lift for active cube
        const baseOffsetY = (index % 2 === 0 ? 0.6 : -0.6);
        const levitationY = isSelected ? 0.5 : isHovered ? 0.25 : 0;
        const bobbing = Math.sin(time * 1.5 + index * 1.3) * (isSelected ? 0.08 : 0.03);
        child.position.y = THREE.MathUtils.lerp(child.position.y, baseOffsetY + levitationY + bobbing, 0.08);

        if (isSelected) {
          child.rotation.y += 0.012;
        }

        // Animate holographic vertical scan plane
        const scanMesh = scanPlaneRefs.current[index];
        if (scanMesh && (isSelected || isHovered)) {
          scanMesh.position.y = Math.sin(time * 3) * 0.75;
        }

        // Animate cybernetic pedestal rings
        const ringMesh = ringRefs.current[index];
        if (ringMesh && (isSelected || isHovered)) {
          ringMesh.rotation.z = time * 0.5;
        }
      }
    });
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => {
        const angle = (index / projects.length) * Math.PI * 2;
        const radius = 5.2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isSelected = selected === index;
        const isHovered = hovered === index;

        return (
          <group
            key={project.title}
            position={[x, (index % 2 === 0 ? 0.6 : -0.6), z]}
            onClick={(e) => { e.stopPropagation(); onSelect(isSelected ? null : index); }}
            onPointerEnter={() => { setHovered(index); document.body.style.cursor = 'pointer'; }}
            onPointerLeave={() => { setHovered(null); document.body.style.cursor = 'default'; }}
          >
            {/* Holographic Light Emitter Beam (Vertical Conical Light Projection) */}
            {(isSelected || isHovered) && (
              <group position={[0, -1.6, 0]}>
                {/* Translucent Light Cylinder / Beam */}
                <mesh>
                  <cylinderGeometry args={[0.55, 1.7, 3.2, 32, 1, true]} />
                  <meshBasicMaterial
                    color={project.color}
                    transparent
                    opacity={isSelected ? 0.35 : 0.18}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                  />
                </mesh>

                {/* Inner Bright Beam Core */}
                <mesh>
                  <cylinderGeometry args={[0.2, 0.8, 3.2, 16, 1, true]} />
                  <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={isSelected ? 0.25 : 0.12}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                  />
                </mesh>

                {/* Rotating Cybernetic Pedestal Base Ring */}
                <mesh
                  ref={(el) => (ringRefs.current[index] = el)}
                  position={[0, -1.6, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <ringGeometry args={[1.65, 1.74, 48]} />
                  <meshBasicMaterial color={project.color} transparent opacity={0.65} side={THREE.DoubleSide} />
                </mesh>

                {/* Inner Counter-Rotating Ring */}
                <mesh
                  position={[0, -1.58, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <ringGeometry args={[1.15, 1.22, 32]} />
                  <meshBasicMaterial color={project.color} transparent opacity={0.4} side={THREE.DoubleSide} />
                </mesh>
              </group>
            )}

            {/* Main Holographic 3D Project Cube */}
            <RoundedBox args={[1.5, 1.5, 1.5]} radius={0.14} smoothness={4}>
              <meshStandardMaterial
                color={project.color}
                emissive={project.color}
                emissiveIntensity={isSelected ? 0.5 : isHovered ? 0.3 : 0.12}
                metalness={0.85}
                roughness={0.18}
                transparent
                opacity={isSelected ? 0.95 : isHovered ? 0.9 : 0.82}
              />
            </RoundedBox>

            {/* Holographic Wireframe Cage when selected */}
            {isSelected && (
              <RoundedBox args={[1.58, 1.58, 1.58]} radius={0.14} smoothness={4}>
                <meshBasicMaterial color={project.color} wireframe transparent opacity={0.4} />
              </RoundedBox>
            )}

            {/* Animated Laser Scanning Plane */}
            {(isSelected || isHovered) && (
              <mesh
                ref={(el) => (scanPlaneRefs.current[index] = el)}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <planeGeometry args={[1.52, 1.52]} />
                <meshBasicMaterial
                  color="#ffffff"
                  transparent
                  opacity={0.35}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            )}

            {/* Prominent Billboard Title (Always directly faces camera) */}
            <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
              <Text
                position={[0, 1.4, 0]}
                fontSize={0.32}
                color={isSelected || isHovered ? '#ffffff' : '#f8fafc'}
                anchorX="center"
                anchorY="middle"
                maxWidth={4.2}
                lineHeight={1.25}
                outlineWidth={0.038}
                outlineColor="#000000"
              >
                {project.title.replace('\n', ' ')}
              </Text>
            </Billboard>

            {/* Orbiting Equatorial Glow Ring */}
            {(isHovered || isSelected) && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.3, 1.38, 48]} />
                <meshBasicMaterial color={project.color} transparent opacity={0.65} side={THREE.DoubleSide} />
              </mesh>
            )}

            {/* Corner Hologram Beacon Particles */}
            {[[-0.75, -0.75, 0.75], [0.75, -0.75, 0.75], [-0.75, 0.75, 0.75], [0.75, 0.75, 0.75]].map(([cx, cy, cz], pi) => (
              <mesh key={pi} position={[cx * 1.08, cy * 1.08, cz * 1.08]}>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshBasicMaterial color={project.color} transparent opacity={isSelected ? 0.95 : 0.6} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};
