import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const icons = [
  { label: 'AWS', position: [-3.2, 1.8, 0.5] as [number, number, number], color: '#FF9900' },
  { label: 'K8s', position: [3.0, 1.5, -0.5] as [number, number, number], color: '#326CE5' },
  { label: 'Docker', position: [-2.8, -1.6, 0.8] as [number, number, number], color: '#2496ED' },
  { label: 'Terraform', position: [2.6, -1.4, -0.3] as [number, number, number], color: '#7B42BC' },
  { label: 'Git', position: [0.2, 2.4, -1] as [number, number, number], color: '#F05032' },
]

function FloatingIcon({ label, position, color }: { label: string; position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Group>(null)
  const offset = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + offset.current) * 0.25
      ref.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.3}
          transparent
          opacity={0.85}
        />
      </mesh>
      <Html distanceFactor={8} center>
        <div className="px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap"
          style={{
            background: 'rgba(8,11,18,0.85)',
            border: `1px solid ${color}55`,
            color: '#e2e8f0',
            backdropFilter: 'blur(8px)',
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
