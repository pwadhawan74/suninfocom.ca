'use client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

function Orb() {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!mesh.current) return
    mesh.current.rotation.y = clock.getElapsedTime() * 0.08
    mesh.current.rotation.x = clock.getElapsedTime() * 0.04
  })
  return (
    <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.3}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.1, 128, 128]} />
        <MeshDistortMaterial
          color="#CDB4DB"
          distort={0.38}
          speed={1.6}
          roughness={0}
          metalness={0.12}
          emissive="#A2D2FF"
          emissiveIntensity={0.45}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Outer glow ring */}
      <mesh scale={1.35}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <MeshDistortMaterial
          color="#BDE0FE"
          distort={0.5}
          speed={2}
          transparent
          opacity={0.18}
        />
      </mesh>
    </Float>
  )
}

export default function MiniOrbCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 3]}   intensity={1.4} color="#FFC8DD" />
      <pointLight position={[-3, -2, -3]} intensity={0.9} color="#A2D2FF" />
      <Orb />
    </Canvas>
  )
}
