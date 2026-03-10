import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float, Text3D } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const sphereRef = useRef();
  
  useFrame(({ clock }) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#2563eb"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        emissive="#2563eb"
        emissiveIntensity={0.2}
      />
    </Sphere>
  );
};

const FloatingCubes = () => {
  const cubes = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 20; i++) {
      positions.push({
        position: [(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
        scale: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 60 + 200}, 70%, 50%)`,
      });
    }
    return positions;
  }, []);

  const cubesRef = useRef([]);

  useFrame(({ clock }) => {
    cubesRef.current.forEach((cube, i) => {
      if (cube) {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.02;
        cube.position.y += Math.sin(clock.getElapsedTime() + i) * 0.002;
      }
    });
  });

  return (
    <>
      {cubes.map((props, i) => (
        <mesh
          key={i}
          ref={(el) => (cubesRef.current[i] = el)}
          position={props.position}
          rotation={props.rotation}
          scale={props.scale}
        >
          <boxGeometry />
          <meshStandardMaterial color={props.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </>
  );
};

const ParticleField = () => {
  const particlesRef = useRef();
  const particleCount = 1000;
  
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      // Sphere distribution
      const radius = 5 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      // Colors based on position
      colors[i * 3] = 0.2 + Math.random() * 0.3;
      colors[i * 3 + 1] = 0.4 + Math.random() * 0.5;
      colors[i * 3 + 2] = 0.8 + Math.random() * 0.2;
    }
    
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} vertexColors transparent opacity={0.8} />
    </points>
  );
};

const CodeRain = () => {
  const codeRef = useRef();
  const codeStrings = ['</>', '{}', '()', '=>', 'const', 'let', 'function', 'class', 'import', 'export', 'return', 'if', 'else', 'for', 'while'];
  
  useFrame(({ clock }) => {
    if (codeRef.current) {
      codeRef.current.children.forEach((child, i) => {
        child.position.y -= 0.05;
        if (child.position.y < -5) {
          child.position.y = 5;
          child.position.x = (Math.random() - 0.5) * 8;
          child.material.opacity = 0.3 + Math.random() * 0.3;
        }
      });
    }
  });

  return (
    <group ref={codeRef}>
      {codeStrings.map((code, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 8,
            Math.random() * 10 - 5,
            -5 + Math.random() * 2
          ]}
        >
          <textGeometry args={[code, { font: 'helvetiker', size: 0.3, height: 0.05 }]} />
          <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.3} transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="hero-3d-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <pointLight position={[-10, -10, -10]} color="#10b981" />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <AnimatedSphere />
        </Float>
        
        <FloatingCubes />
        <ParticleField />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
};

export default Hero3D;