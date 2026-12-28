import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function Planet() {
  const meshRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12
      meshRef.current.rotation.x += delta * 0.04
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.06
    }
  })

  return (
    <group position={[1.2, 0.1, 0]}>
      {/* Core planet */}
      <Sphere ref={meshRef} args={[1.45, 64, 64]}>
        <MeshDistortMaterial
          color="#0ea5e9"
          attach="material"
          distort={0.32}
          speed={1.6}
          roughness={0.15}
          metalness={0.85}
          emissive="#0369a1"
          emissiveIntensity={0.45}
        />
      </Sphere>

      {/* Atmosphere glow */}
      <Sphere args={[1.58, 32, 32]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.07} side={THREE.BackSide} />
      </Sphere>
      <Sphere args={[1.52, 32, 32]}>
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.06} />
      </Sphere>

      {/* Primary orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3.2, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.028, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
      </mesh>

      {/* Secondary ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.4, 0.5, 0.1]}>
        <torusGeometry args={[2.55, 0.012, 12, 100]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.4} />
      </mesh>

      {/* Tiny satellite dots on rings */}
      <mesh position={[2.15, 0.3, 0.4]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[-1.8, -0.5, 0.9]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
    </group>
  )
}
