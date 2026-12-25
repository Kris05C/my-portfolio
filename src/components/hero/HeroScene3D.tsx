import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import type { ThemeMode } from '../../hooks/useTheme'

interface HeroScene3DProps {
  theme: ThemeMode
}

function ArchitectCore({ theme }: { theme: ThemeMode }) {
  const groupRef = useRef<THREE.Group>(null)
  const ringOneRef = useRef<THREE.Mesh>(null)
  const ringTwoRef = useRef<THREE.Mesh>(null)
  const ringThreeRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  const isDark = theme === 'dark'
  const primaryColor = isDark ? '#38bdf8' : '#2563eb'
  const secondaryColor = isDark ? '#8b5cf6' : '#6366f1'
  const coreColor = isDark ? '#0f172a' : '#dbeafe'

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.28
      const targetY = state.pointer.x * 0.36
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 3.5
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.14,
        dt * 3.5
      )
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.22
      wireRef.current.rotation.z += dt * 0.1
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.35
      ringOneRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.4) * 0.08
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.28
      ringTwoRef.current.rotation.y = Math.PI * 0.25 + Math.cos(t * 0.35) * 0.1
    }

    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.x += dt * 0.2
      ringThreeRef.current.rotation.z += dt * 0.18
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
        {/* Inner liquid-metal / glass core */}
        <mesh>
          <icosahedronGeometry args={[1.15, 4]} />
          <MeshDistortMaterial
            color={coreColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.28 : 0.14}
            roughness={0.22}
            metalness={0.85}
            distort={0.24}
            speed={1.8}
          />
        </mesh>

        {/* Outer geodesic wireframe lattice */}
        <mesh ref={wireRef} scale={1.45}>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshBasicMaterial
            color={primaryColor}
            wireframe
            transparent
            opacity={isDark ? 0.38 : 0.3}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ringOneRef} rotation={[Math.PI * 0.35, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.016, 16, 110]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={0.85}
            roughness={0.3}
            metalness={0.8}
          />
          <mesh position={[2.05, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={primaryColor}
              emissiveIntensity={1.6}
            />
          </mesh>
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ringTwoRef} rotation={[-Math.PI * 0.3, Math.PI * 0.25, 0.4]}>
          <torusGeometry args={[2.42, 0.013, 16, 120]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={0.75}
            roughness={0.3}
            metalness={0.8}
          />
          <mesh position={[-2.42, 0, 0]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={secondaryColor}
              emissiveIntensity={1.6}
            />
          </mesh>
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ringThreeRef} rotation={[Math.PI * 0.48, -0.35, 0]}>
          <torusGeometry args={[2.78, 0.009, 12, 120]} />
          <meshStandardMaterial
            color={primaryColor}
            transparent
            opacity={0.45}
            roughness={0.4}
            metalness={0.7}
          />
        </mesh>
      </Float>

      <Sparkles
        count={68}
        scale={6.4}
        size={isDark ? 2.2 : 1.7}
        speed={0.35}
        opacity={isDark ? 0.65 : 0.45}
        color={primaryColor}
      />
    </group>
  )
}

export default function HeroScene3D({ theme }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={theme === 'dark' ? 0.55 : 0.85} />
      <directionalLight position={[5, 5, 5]} intensity={1.35} color="#38bdf8" />
      <pointLight position={[-5, -3, 3]} intensity={1.1} color="#8b5cf6" />
      <ArchitectCore theme={theme} />
    </Canvas>
  )
}
