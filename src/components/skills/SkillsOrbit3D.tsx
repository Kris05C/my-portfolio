import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { ThemeMode } from '../../hooks/useTheme'

const ORBIT_NODES = [
  { label: 'C++ / DSA', pos: [1.85, 0.45, 0.3] as [number, number, number], color: '#38bdf8' },
  { label: 'React / Vite', pos: [-1.7, 0.75, 0.6] as [number, number, number], color: '#60a5fa' },
  { label: 'TypeScript', pos: [0.3, 1.75, -0.5] as [number, number, number], color: '#818cf8' },
  { label: 'Python / AI', pos: [-0.85, -1.55, 0.9] as [number, number, number], color: '#a855f7' },
  { label: 'Supabase / SQL', pos: [1.35, -1.25, -0.75] as [number, number, number], color: '#2dd4bf' },
  { label: 'Next.js / Java', pos: [-1.5, -0.35, -1.25] as [number, number, number], color: '#38bdf8' },
]

function Constellation({ theme }: { theme: ThemeMode }) {
  const groupRef = useRef<THREE.Group>(null)
  const isDark = theme === 'dark'

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.4} floatIntensity={0.35} rotationIntensity={0.2}>
        <mesh>
          <octahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color={isDark ? '#0f172a' : '#e0f2fe'}
            emissive={isDark ? '#38bdf8' : '#2563eb'}
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>

        <mesh rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.012, 12, 72]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[-Math.PI / 3.5, -0.4, 0.5]}>
          <torusGeometry args={[1.95, 0.012, 12, 72]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
        </mesh>

        {ORBIT_NODES.map((node) => (
          <group key={node.label} position={node.pos}>
            <mesh>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={node.color}
                emissiveIntensity={1.3}
              />
            </mesh>
            <Html distanceFactor={7.5} center>
              <div
                className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium shadow-lg backdrop-blur-md ${
                  isDark
                    ? 'border-sky-400/35 bg-slate-950/90 text-sky-100'
                    : 'border-blue-500/30 bg-white/95 text-slate-900'
                }`}
              >
                {node.label}
              </div>
            </Html>
          </group>
        ))}
      </Float>
    </group>
  )
}

export interface SkillsOrbit3DProps {
  theme: ThemeMode
  interactive?: boolean
  compact?: boolean
}

export default function SkillsOrbit3D({
  theme,
  interactive = true,
  compact = false,
}: SkillsOrbit3DProps) {
  return (
    <Canvas
      dpr={compact ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{ antialias: !compact, alpha: true }}
      className={`h-full w-full ${
        interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} color="#38bdf8" />
      <Constellation theme={theme} />
      {interactive && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      )}
    </Canvas>
  )
}
