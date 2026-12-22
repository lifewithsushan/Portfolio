import { Component, useRef, useMemo, useState, useEffect, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Line } from "@react-three/drei";
import type { Mesh, Group } from "three";
import * as THREE from "three";

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function TechKnot() {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.15;
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.z = Math.cos(clock.getElapsedTime() * 0.15) * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.35}>
      <mesh ref={meshRef} scale={1.25}>
        <torusKnotGeometry args={[0.8, 0.28, 128, 16]} />
        <MeshDistortMaterial
          color="#d4a853"
          emissive="#d4a853"
          emissiveIntensity={0.18}
          metalness={0.9}
          roughness={0.15}
          transparent
          opacity={0.42}
          speed={1.5}
          distort={0.12}
        />
      </mesh>
    </Float>
  );
}

function OrbitingShape({
  radius,
  speed,
  color,
  geometry,
  offset = 0,
}: {
  radius: number;
  speed: number;
  color: string;
  geometry: "icosahedron" | "octahedron" | "tetrahedron";
  offset?: number;
}) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime() * speed + offset;
      groupRef.current.position.x = Math.cos(t) * radius;
      groupRef.current.position.z = Math.sin(t) * radius;
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.45;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.008;
      meshRef.current.rotation.y += 0.015;
    }
  });

  const geo: [number, number] =
    geometry === "icosahedron" ? [0.22, 0] : geometry === "octahedron" ? [0.2, 0] : [0.18, 0];

  return (
    <group ref={groupRef}>
      <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh ref={meshRef}>
          {geometry === "icosahedron" && <icosahedronGeometry args={geo} />}
          {geometry === "octahedron" && <octahedronGeometry args={geo} />}
          {geometry === "tetrahedron" && <tetrahedronGeometry args={geo} />}
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            metalness={0.75}
            roughness={0.25}
            transparent
            opacity={0.45}
            speed={1.2}
            distort={0.08}
          />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitRing({ radius, color }: { radius: number; color: string }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return pts;
  }, [radius]);

  return <Line points={points} color={color} lineWidth={1} transparent opacity={0.12} />;
}

function TechParticles() {
  const [positions, colors, sizes] = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const palette = [
      new THREE.Color("#d4a853"),
      new THREE.Color("#e8c46a"),
      new THREE.Color("#f5e6b0"),
      new THREE.Color("#9a7732"),
      new THREE.Color("#f5f5f0"),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      siz[i] = Math.random() * 0.05 + 0.02;
    }
    return [pos, col, siz];
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.45} sizeAttenuation />
    </points>
  );
}

export function ThreeBackground() {
  const [opacity, setOpacity] = useState(0.38);
  const [enabled, setEnabled] = useState(true);
  const visible = opacity > 0.01;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setEnabled(false);
      return;
    }
    const onScroll = () => {
      const scrollY = window.scrollY;
      setOpacity(Math.max(0, 0.38 - scrollY / 700));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!enabled) return null;

  return (
    <CanvasErrorBoundary>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity }}
      >
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.5, 5.5], fov: 50 }}
        >
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={0.6} color="#d4a853" />
          <pointLight position={[-4, 3, 3]} intensity={0.35} color="#f5e6b0" />
          <pointLight position={[3, -3, 4]} intensity={0.25} color="#9a7732" />
          <Sparkles count={24} scale={12} size={0.75} speed={0.25} opacity={0.14} color="#d4a853" />
          <OrbitRing radius={2} color="#d4a853" />
          <OrbitRing radius={2.8} color="#f5e6b0" />
          <TechKnot />
          <OrbitingShape radius={2} speed={0.35} color="#e8c46a" geometry="icosahedron" offset={0} />
          <OrbitingShape radius={2.8} speed={-0.25} color="#9a7732" geometry="octahedron" offset={1.5} />
          <OrbitingShape radius={2.3} speed={0.4} color="#f5e6b0" geometry="tetrahedron" offset={3} />
          <TechParticles />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
