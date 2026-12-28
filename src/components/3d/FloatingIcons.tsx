import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const icons = [
  { label: 'AWS', position: [-3.4, 1.9, 0.4] as [number, number, number], color: '#FF9900' },
  { label: 'K8s', position: [3.2, 1.6, -0.4] as [number, number, number], color: '#326CE5' },
  { label: 'Docker', position: [-3.0, -1.7, 0.7] as [number, number, number], color: '#2496ED' },
  { label: 'Terraform', position: [2.8, -1.5, -0.2] as [number, number, number], color: '#7B42BC' },
  { label: 'Git', position: [0.1, 2.6, -1.1] as [number, number, number], color: '#F05032' },
  { label: 'AIOps', position: [-2.0, 0.3, 1.8] as [number, number, number], color: '#10B981' },
  { label: 'MLOps', position: [2.2, 0.2, 1.6] as [number, number, number], color: '#EC4899' },
]

function FloatingIcon({
  label,
  position,
  color,
}: {
  label: string
  position: [number, number, number]
  color: string
}) {
  const ref = useRef<THREE.Group>(null)
  const offset = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.75 + offset.current) * 0.28
      ref.current.rotation.y = state.clock.elapsedTime * 0.35
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4 + offset.current) * 0.15
    }
  })

  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.65}
          roughness={0.25}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* soft glow sphere */}
      <mesh>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} />
      </mesh>
      <Html distanceFactor={8} center>
        <div
          className="px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap"
          style={{
            background: 'rgba(8,11,18,0.88)',
            border: `1px solid ${color}66`,
            color: '#e2e8f0',
            backdropFilter: 'blur(8px)',
            boxShadow: `0 0 12px ${color}33`,
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  )
}

export function FloatingIcons() {
  return (
    <>
      {icons.map((icon) => (
        <FloatingIcon key={icon.label} {...icon} />
      ))}
    </>
  )
}
