import { useRef, useMemo } from "react";

import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleSystem = () => {
  const pointsRef = useRef();
  
  const count = 2000;
  
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    
    const colorCream = new THREE.Color('#D4A373');
    const colorBrown = new THREE.Color('#423C33');
    
    // Using a seeded random replacement or just generate once since useMemo will only run once during mount based on empty dependency array.
    // However, eslint react-hooks/purity complains about Math.random inside useMemo if useMemo is considered "during render" which it is.
    // Let's create a deterministic function for pseudo-random numbers based on index.
    const pseudoRandom = (seed) => {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }
    
    for (let i = 0; i < count; i++) {
      const seed1 = i * 3.14;
      const seed2 = i * 2.71;
      const seed3 = i * 1.61;
      const seed4 = i * 0.99;

      const r = 15 * Math.cbrt(pseudoRandom(seed1));
      const theta = pseudoRandom(seed2) * 2 * Math.PI;
      const phi = Math.acos(2 * pseudoRandom(seed3) - 1);
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      const mixedColor = colorCream.clone().lerp(colorBrown, pseudoRandom(seed4));
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.05;
      pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

export const Skills = () => {
  const skillsList = [
    "User Research", "Wireframing", "Prototyping", "Interaction Design",
    "Design Systems", "Usability Testing", "Figma", "Webflow", "React", "Three.js"
  ];

  return (
    <section id="skills" className="relative w-full min-h-screen flex items-center justify-center bg-brown-900 text-cream-100 py-32 overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
          <ParticleSystem />
        </Canvas>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-6xl md:text-8xl font-bold mb-16 tracking-tighter uppercase text-accent">Capabilities</h2>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {skillsList.map((skill, index) => (
            <div 
              key={index}
              className="px-6 py-4 border border-cream-100/30 rounded-full text-lg md:text-2xl font-light tracking-wide backdrop-blur-sm hover:bg-cream-100 hover:text-brown-900 transition-colors duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
