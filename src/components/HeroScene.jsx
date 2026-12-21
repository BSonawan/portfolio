import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  varying float vPhase;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.55 + aPhase + p.x) * 0.045;
    p.x += cos(uTime * 0.38 + aPhase + p.z) * 0.025;
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (16.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vPhase = aPhase;
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying float vPhase;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.8 + vPhase);
    float alpha = smoothstep(0.5, 0.12, d) * pulse;
    vec3 color = mix(vec3(0.77, 0.38, 0.23), vec3(0.66, 0.73, 0.63), pulse);
    gl_FragColor = vec4(color, alpha);
  }
`;

function ParticleNebula({ compact }) {
  const points = useRef();
  const material = useRef();
  const count = compact ? 420 : 900;

  const { positions, sizes, phases } = useMemo(() => {
    const positionsArray = new Float32Array(count * 3);
    const sizesArray = new Float32Array(count);
    const phasesArray = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const r = 2.1 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positionsArray[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positionsArray[i * 3 + 1] = r * Math.cos(phi);
      positionsArray[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sizesArray[i] = 0.45 + Math.random() * 1.35;
      phasesArray[i] = Math.random() * Math.PI * 2;
    }
    return { positions: positionsArray, sizes: sizesArray, phases: phasesArray };
  }, [count]);

  useFrame(({ clock, mouse }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.018 + mouse.x * 0.09;
      points.current.rotation.x = mouse.y * 0.055;
    }
    if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function NeuralShell() {
  const shell = useRef();
  const lines = useRef();

  useFrame(({ clock, mouse }) => {
    if (shell.current) {
      shell.current.rotation.y = clock.elapsedTime * 0.13 + mouse.x * 0.18;
      shell.current.rotation.x = -0.12 + mouse.y * 0.11;
    }
    if (lines.current) lines.current.rotation.z = clock.elapsedTime * -0.07;
  });

  return (
    <group ref={shell}>
      <mesh>
        <icosahedronGeometry args={[1.32, 2]} />
        <meshPhysicalMaterial
          color="#1f3a2e"
          emissive="#5b7b5a"
          emissiveIntensity={0.28}
          roughness={0.16}
          metalness={0.84}
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
          wireframe
        />
      </mesh>

      <mesh scale={0.68} ref={lines}>
        <icosahedronGeometry args={[1.32, 1]} />
        <meshBasicMaterial color="#a9bba0" transparent opacity={0.28} wireframe />
      </mesh>

      {[
        [0.34, 0.42, "#c4623a", 1.72],
        [-0.55, -0.22, "#a9bba0", 1.56],
        [0.18, -0.68, "#e8dcc4", 1.88]
      ].map(([tilt, turn, color, radius], index) => (
        <mesh
          key={index}
          rotation={[tilt, turn, index * 0.72]}
        >
          <torusGeometry args={[radius, index === 1 ? 0.018 : 0.026, 8, 160]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.8}
            roughness={0.2}
            metalness={0.68}
          />
        </mesh>
      ))}

      <mesh>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshPhysicalMaterial
          color="#c4623a"
          emissive="#74351f"
          emissiveIntensity={0.9}
          roughness={0.12}
          metalness={0.38}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>
    </group>
  );
}

function HolographicMonolith() {
  const monolith = useRef();

  useFrame(({ clock, mouse }) => {
    if (!monolith.current) return;
    monolith.current.position.y = -1.78 + Math.sin(clock.elapsedTime * 1.1) * 0.07;
    monolith.current.rotation.z = -0.05 + mouse.x * 0.06;
  });

  return (
    <group ref={monolith} position={[0, -1.78, 0]}>
      <mesh>
        <cylinderGeometry args={[1.42, 1.72, 0.12, 64]} />
        <meshStandardMaterial color="#1f3a2e" emissive="#c4623a" emissiveIntensity={0.12} metalness={0.64} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[1.04, 1.04, 0.025, 64]} />
        <meshBasicMaterial color="#a9bba0" transparent opacity={0.2} />
      </mesh>
      {[-0.9, -0.45, 0, 0.45, 0.9].map((x, index) => (
        <mesh key={x} position={[x, 0.19 + (index % 2) * 0.04, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.035, 0.12 + (index % 3) * 0.08, 0.035]} />
          <meshBasicMaterial color={index % 2 ? "#a9bba0" : "#c4623a"} transparent opacity={0.72} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const isCompact = typeof window !== "undefined" && window.matchMedia("(max-width: 620px)").matches;
  return (
    <Canvas
      camera={{ position: [0, 0.15, 6.1], fov: 43 }}
      dpr={[1, isCompact ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <SceneContents compact={isCompact} />
    </Canvas>
  );
}

function SceneContents({ compact }) {
  const rig = useRef();

  useFrame(({ clock, mouse }) => {
    if (!rig.current) return;
    rig.current.position.x = THREE.MathUtils.lerp(rig.current.position.x, mouse.x * 0.16, 0.035);
    rig.current.position.y = THREE.MathUtils.lerp(rig.current.position.y, mouse.y * 0.1 + Math.sin(clock.elapsedTime * 0.45) * 0.08, 0.035);
  });

  return (
    <>
      <fog attach="fog" args={["#faf6ee", 5.5, 10]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#faf6ee" />
      <pointLight position={[-4, 1, 3]} intensity={2.2} color="#c4623a" />
      <pointLight position={[4, -2, 2]} intensity={1.7} color="#a9bba0" />
      <group ref={rig}>
        <NeuralShell />
        <HolographicMonolith />
        <ParticleNebula compact={compact} />
      </group>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.04}
        autoRotate
        autoRotateSpeed={0.22}
      />
    </>
  );
}
