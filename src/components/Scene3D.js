import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere() {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[1.4, 100, 100]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00d4ff"
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0}
          metalness={0.9}
          transparent
          opacity={0.85}
          envMapIntensity={2}
        />
      </Sphere>
    </Float>
  );
}

function Orbiter({ radius, speed, color, size = 0.08 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t * 0.6) * radius * 0.4;
    ref.current.position.z = Math.sin(t) * radius;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </mesh>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.03;
    ref.current.rotation.x = clock.elapsedTime * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00d4ff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function RingMesh({ radius, tube, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.x = Math.PI / 2 + clock.elapsedTime * 0.1;
    ref.current.rotation.z = clock.elapsedTime * 0.05;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.4} wireframe />
    </mesh>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#7c3aed" />
      <pointLight position={[0, 5, -5]} intensity={1} color="#06b6d4" />

      <Stars radius={50} depth={50} count={3000} factor={3} saturation={0.5} fade speed={1} />
      <ParticleField />
      <AnimatedSphere />
      <RingMesh radius={2.2} tube={0.008} color="#00d4ff" />
      <RingMesh radius={2.8} tube={0.006} color="#7c3aed" />
      <Orbiter radius={2.2} speed={0.8} color="#f59e0b" size={0.1} />
      <Orbiter radius={2.5} speed={-0.5} color="#10b981" size={0.07} />
      <Orbiter radius={3} speed={0.3} color="#ec4899" size={0.09} />
    </Canvas>
  );
}
