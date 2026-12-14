import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function Planet() {
  const meshRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15
      meshRef.current.rotation.x += delta * 0.05
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.1
      ringRef.current.rotation.x = Math.PI / 3
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Core planet */}
      <Sphere ref={meshRef} args={[1.4, 64, 64]}>
        <MeshDistortMaterial
          color="#0ea5e9"
          attach="material"
          distort={0.35}
          speed={1.8}
          roughness={0.2}
          metalness={0.8}
          emissive="#0369a1"
          emissiveIntensity={0.4}
        />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[1.5, 32, 32]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.08} />
      </Sphere>

      {/* Orbital ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[2.6, 0.015, 16, 100]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
