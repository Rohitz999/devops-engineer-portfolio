import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { Suspense } from 'react'
import { Planet } from './Planet'
import { Particles } from './Particles'
import { FloatingIcons } from './FloatingIcons'

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.2, 7.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <pointLight position={[6, 5, 5]} intensity={1.3} color="#22d3ee" />
          <pointLight position={[-5, -2, 4]} intensity={0.7} color="#818cf8" />
          <pointLight position={[0, 3, -4]} intensity={0.4} color="#ec4899" />
          <directionalLight position={[2, 6, 4]} intensity={0.45} />

          <Planet />
          <Particles count={140} />
          <FloatingIcons />
          <Stars radius={90} depth={50} count={1200} factor={3.2} saturation={0} fade speed={0.6} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.35}
            maxPolarAngle={Math.PI / 1.65}
            minPolarAngle={Math.PI / 3.2}
            rotateSpeed={0.4}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
