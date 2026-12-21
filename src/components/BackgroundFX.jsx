import { Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const NODE_COUNT = 34;
const CONNECTION_DISTANCE = 3.9;
const MAX_SEGMENTS = (NODE_COUNT * (NODE_COUNT - 1)) / 2;

// Vanta-NET-inspired 3D constellation mesh built natively on Three.js r172.
function NeuralConstellation({ reduceMotion }) {
  const groupRef = useRef(null);
  const lineGeoRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const nodesMeshRef = useRef(null);

  const { nodes, linePositions, lineColors } = useMemo(() => {
    const generatedNodes = Array.from({ length: NODE_COUNT }, (_, index) => {
      const goldenAngle = index * 2.3999632;
      const radius = 3.4 + (index % 5) * 1.15;
      const baseX = Math.cos(goldenAngle) * radius;
      const baseY = ((index % 7) - 3) * 1.05;
      const baseZ = Math.sin(goldenAngle) * radius * 0.55 - 2.6;
      return {
        baseX,
        baseY,
        baseZ,
        speed: 0.35 + (index % 4) * 0.14,
        phase: index * 0.65,
        scale: 0.045 + (index % 3) * 0.018
      };
    });

    return {
      nodes: generatedNodes,
      linePositions: new Float32Array(MAX_SEGMENTS * 6),
      lineColors: new Float32Array(MAX_SEGMENTS * 6)
    };
  }, []);

  const currentPositions = useMemo(
    () => nodes.map((node) => new THREE.Vector3(node.baseX, node.baseY, node.baseZ)),
    [nodes]
  );

  useFrame(({ clock, pointer }) => {
    const t = reduceMotion ? 0 : clock.elapsedTime;
    const scrollLimit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = window.scrollY / scrollLimit;

    if (groupRef.current) {
      const targetRotY = (reduceMotion ? 0 : t * 0.045) + pointer.x * 0.18;
      const targetRotX = pointer.y * 0.1 - scrollRatio * 0.25;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollRatio * 1.4,
        0.05
      );
    }

    if (nodesMeshRef.current) {
      nodes.forEach((node, index) => {
        const px = node.baseX + Math.sin(t * node.speed + node.phase) * 0.42;
        const py = node.baseY + Math.cos(t * node.speed * 0.9 + node.phase) * 0.36;
        const pz = node.baseZ + Math.sin(t * node.speed * 0.7 + node.phase) * 0.35;

        currentPositions[index].set(px, py, pz);
        dummy.position.set(px, py, pz);
        dummy.scale.setScalar(node.scale);
        dummy.updateMatrix();
        nodesMeshRef.current.setMatrixAt(index, dummy.matrix);
      });
      nodesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (lineGeoRef.current) {
      let segmentCount = 0;
      const moss = [0.36, 0.48, 0.35];
      const sand = [0.91, 0.86, 0.77];

      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dist = currentPositions[i].distanceTo(currentPositions[j]);
          if (dist < CONNECTION_DISTANCE) {
            const strength = 1 - dist / CONNECTION_DISTANCE;
            const offset = segmentCount * 6;
            linePositions[offset] = currentPositions[i].x;
            linePositions[offset + 1] = currentPositions[i].y;
            linePositions[offset + 2] = currentPositions[i].z;
            linePositions[offset + 3] = currentPositions[j].x;
            linePositions[offset + 4] = currentPositions[j].y;
            linePositions[offset + 5] = currentPositions[j].z;

            lineColors[offset] = moss[0] * strength;
            lineColors[offset + 1] = moss[1] * strength;
            lineColors[offset + 2] = moss[2] * strength;
            lineColors[offset + 3] = sand[0] * strength;
            lineColors[offset + 4] = sand[1] * strength;
            lineColors[offset + 5] = sand[2] * strength;
            segmentCount++;
          }
        }
      }

      const posAttr = lineGeoRef.current.getAttribute("position");
      const colorAttr = lineGeoRef.current.getAttribute("color");
      if (posAttr && colorAttr) {
        posAttr.needsUpdate = true;
        colorAttr.needsUpdate = true;
      }
      lineGeoRef.current.setDrawRange(0, segmentCount * 2);
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={nodesMeshRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#22d3ee"
          emissiveIntensity={1.45}
          roughness={0.25}
        />
      </instancedMesh>

      <lineSegments>
        <bufferGeometry ref={lineGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.42} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

export default function BackgroundFX() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="background-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 8.5], fov: 56 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[3, 4, 5]} intensity={1.8} color="#38bdf8" />
        <pointLight position={[-4, -2, 2]} intensity={1.1} color="#a855f7" />
        <Stars
          radius={80}
          depth={45}
          count={1400}
          factor={3.6}
          fade
          speed={reduceMotion ? 0 : 0.65}
        />
        <NeuralConstellation reduceMotion={Boolean(reduceMotion)} />
      </Canvas>
    </div>
  );
}
