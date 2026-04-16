'use client'
import { useRef, useMemo, Suspense, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Html } from '@react-three/drei'
import * as THREE from 'three'

// ─────────────────────────────────────────────────────────────
// PALETTE
// ─────────────────────────────────────────────────────────────
const PAL = {
  lav:    '#CDB4DB',
  pink:   '#FFC8DD',
  bpnk:   '#FFAFCC',
  lblu:   '#BDE0FE',
  skbl:   '#A2D2FF',
  coral:  '#F49097',
  violet: '#DFB2F4',
  lemon:  '#F5E960',
  teal:   '#55D6C2',
}
const PAL_COLS = [PAL.lav, PAL.skbl, PAL.pink, PAL.coral, PAL.teal, PAL.lblu, PAL.bpnk, PAL.violet]

// ─────────────────────────────────────────────────────────────
// BEAR COLORS
// ─────────────────────────────────────────────────────────────
const BEAR = {
  fur:     '#C4956A',   // warm golden-brown body/head
  furDark: '#A67B5B',   // slightly darker for contrast
  earInner:'#DEB2F4',   // lavender inner ear (matches palette)
  eye:     '#1a0a2e',   // very dark navy
  shine:   '#ffffff',
  nose:    '#241212',
  scarf:   '#BDE0FE',   // light blue scarf
  scarfAcc:'#CDB4DB',   // lavender scarf accent
  blush:   '#F49097',   // coral blush
}

// ─────────────────────────────────────────────────────────────
// SCROLL PHASES — bear positions + messages
// ─────────────────────────────────────────────────────────────
const BEAR_PHASES = [
  { maxScroll: 0.25, x: 3.2,  msg: "Hi! I'm Sunny 🐾\nExplore with me!" },
  { maxScroll: 0.52, x: 1.2,  msg: 'We craft websites\nthat drive results ✦' },
  { maxScroll: 0.78, x: -1.2, msg: '500+ happy clients\nacross Canada 🌟' },
  { maxScroll: 1.00, x: -3.2, msg: 'Book a free strategy\ncall today! →' },
]

function getBearPhase(p: number) {
  for (let i = 0; i < BEAR_PHASES.length; i++) {
    if (p <= BEAR_PHASES[i].maxScroll) return i
  }
  return BEAR_PHASES.length - 1
}

// ─────────────────────────────────────────────────────────────
// CONSTELLATION FIELD — atmospheric star particles + lines
// ─────────────────────────────────────────────────────────────
const CONST_N    = 90
const CONST_DIST = 2.0

function ConstellationField({ scrollRef, velocityRef }: {
  scrollRef:   React.MutableRefObject<number>
  velocityRef: React.MutableRefObject<number>
}) {
  const groupRef  = useRef<THREE.Group>(null)
  const ptsMatRef = useRef<THREE.PointsMaterial>(null)
  const linMatRef = useRef<THREE.LineBasicMaterial>(null)

  const { ptsGeo, lineGeo } = useMemo(() => {
    const positions: number[] = []
    for (let i = 0; i < CONST_N; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 3.5 + Math.random() * 3.0
      positions.push(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.sin(phi) * Math.sin(theta) * r * 0.65,
        Math.cos(phi) * r * 0.5,
      )
    }
    const lineVerts: number[] = []
    for (let i = 0; i < CONST_N; i++) {
      for (let j = i + 1; j < CONST_N; j++) {
        const dx = positions[i*3] - positions[j*3]
        const dy = positions[i*3+1] - positions[j*3+1]
        const dz = positions[i*3+2] - positions[j*3+2]
        if (dx*dx + dy*dy + dz*dz < CONST_DIST * CONST_DIST) {
          lineVerts.push(
            positions[i*3], positions[i*3+1], positions[i*3+2],
            positions[j*3], positions[j*3+1], positions[j*3+2],
          )
        }
      }
    }
    const ptsGeo = new THREE.BufferGeometry()
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3))
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineVerts), 3))
    return { ptsGeo, lineGeo }
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t   = clock.getElapsedTime()
    const p   = scrollRef.current
    const vel = velocityRef.current
    groupRef.current.rotation.y = t * 0.028 + vel * 0.06
    groupRef.current.rotation.x = t * 0.012
    const op = Math.min(0.72, 0.12 + p * 0.8 + vel * 0.1)
    if (ptsMatRef.current) ptsMatRef.current.opacity = op
    if (linMatRef.current) linMatRef.current.opacity = op * 0.18
  })

  return (
    <group ref={groupRef}>
      <points geometry={ptsGeo}>
        <pointsMaterial ref={ptsMatRef} size={0.065} color={PAL.lav}
          transparent opacity={0.12} depthWrite={false}
          blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial ref={linMatRef} color={PAL.teal}
          transparent opacity={0.02} depthWrite={false}
          blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// SUNNY BEAR — cute 3D procedural bear mascot
// ─────────────────────────────────────────────────────────────
function SunnyBear({
  scrollRef,
  velocityRef,
}: {
  scrollRef:   React.MutableRefObject<number>
  velocityRef: React.MutableRefObject<number>
}) {
  const groupRef    = useRef<THREE.Group>(null)
  const leftArmRef  = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef  = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)
  const headRef     = useRef<THREE.Group>(null)
  const targetXRef  = useRef(3.2)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const prevPhaseRef = useRef(0)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t   = clock.getElapsedTime()
    const p   = scrollRef.current
    const vel = velocityRef.current

    // Update phase
    const newPhase = getBearPhase(p)
    if (newPhase !== prevPhaseRef.current) {
      prevPhaseRef.current = newPhase
      setPhaseIdx(newPhase)
    }

    // Target X from phase
    targetXRef.current = BEAR_PHASES[newPhase].x

    // Lerp position
    const cx = groupRef.current.position.x
    groupRef.current.position.x += (targetXRef.current - cx) * 0.025

    // Bob up/down
    groupRef.current.position.y = Math.sin(t * 1.55) * 0.12 - 0.15

    // Slight body rock
    groupRef.current.rotation.z = Math.sin(t * 1.55) * 0.04

    // Face direction of travel (face left or right)
    const movingLeft = targetXRef.current < cx
    const targetRY   = movingLeft ? 0.25 : -0.25
    groupRef.current.rotation.y += (targetRY - groupRef.current.rotation.y) * 0.04

    // Walking limb swing — speed proportional to velocity
    const walkAmp   = 0.28 + vel * 0.3
    const walkSpeed = 2.8 + vel * 2.0
    if (leftArmRef.current)  leftArmRef.current.rotation.x  =  Math.sin(t * walkSpeed) * walkAmp * 0.7
    if (rightArmRef.current) rightArmRef.current.rotation.x = -Math.sin(t * walkSpeed) * walkAmp * 0.7
    if (leftLegRef.current)  leftLegRef.current.rotation.x  = -Math.sin(t * walkSpeed) * walkAmp
    if (rightLegRef.current) rightLegRef.current.rotation.x =  Math.sin(t * walkSpeed) * walkAmp

    // Head slight look around
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.12
      headRef.current.rotation.x = Math.sin(t * 0.38) * 0.05
    }

    // Fade out near end of scroll
    const fadeScale = p > 0.88 ? 1 - (p - 0.88) / 0.12 : 1
    groupRef.current.scale.setScalar(Math.max(0.01, fadeScale))

    velocityRef.current *= 0.88
  })

  const furMat     = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.fur,      roughness: 0.75, metalness: 0 }), [])
  const furDarkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.furDark,  roughness: 0.75, metalness: 0 }), [])
  const earInnerMat= useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.earInner, roughness: 0.6,  metalness: 0 }), [])
  const eyeMat     = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.eye,      roughness: 0.3,  metalness: 0.2 }), [])
  const shineMat   = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.shine,    roughness: 0,    metalness: 0.1, emissive: '#ffffff', emissiveIntensity: 0.5 }), [])
  const noseMat    = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.nose,      roughness: 0.4,  metalness: 0 }), [])
  const scarfMat   = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.scarf,    roughness: 0.5,  metalness: 0.05 }), [])
  const blushMat   = useMemo(() => new THREE.MeshStandardMaterial({ color: BEAR.blush,    roughness: 0.8,  transparent: true, opacity: 0.55 }), [])

  return (
    <group ref={groupRef} position={[3.2, -0.15, 0]}>

      {/* ── Speech bubble via Html ──────────────────────── */}
      <Html position={[0, 2.55, 0]} center distanceFactor={6} zIndexRange={[100, 0]}>
        <div
          key={phaseIdx}
          style={{
            background:           'rgba(255,255,255,0.84)',
            backdropFilter:       'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border:               '1px solid rgba(255,255,255,0.65)',
            borderRadius:         14,
            padding:              '9px 14px',
            boxShadow:            '0 6px 28px rgba(205,180,219,0.38), 0 2px 0 rgba(255,255,255,0.5) inset',
            textAlign:            'center',
            minWidth:             140,
            pointerEvents:        'none',
            animation:            'bearBubbleIn 0.35s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {BEAR_PHASES[phaseIdx].msg.split('\n').map((line, i) => (
            <p key={i} style={{
              margin: 0, lineHeight: 1.5, whiteSpace: 'nowrap',
              fontSize: 11, fontWeight: 700, color: 'rgb(55,20,80)',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}>
              {line}
            </p>
          ))}
          {/* Bubble tail */}
          <div style={{
            position: 'absolute', bottom: -7, left: '50%',
            transform: 'translateX(-50%)', width: 0, height: 0,
            borderLeft: '7px solid transparent', borderRight: '7px solid transparent',
            borderTop: '8px solid rgba(255,255,255,0.84)',
          }} />
        </div>
        <style>{`
          @keyframes bearBubbleIn {
            from { opacity: 0; transform: scale(0.82) translateY(6px); }
            to   { opacity: 1; transform: scale(1)    translateY(0);   }
          }
        `}</style>
      </Html>

      {/* ── BODY ───────────────────────────────────────── */}
      <mesh material={furMat} position={[0, 0, 0]} scale={[0.82, 0.92, 0.78]}>
        <sphereGeometry args={[0.78, 32, 32]} />
      </mesh>

      {/* ── HEAD ───────────────────────────────────────── */}
      <group ref={headRef} position={[0, 1.18, 0]}>
        <mesh material={furDarkMat}>
          <sphereGeometry args={[0.58, 32, 32]} />
        </mesh>

        {/* Snout area */}
        <mesh material={furMat} position={[0, -0.08, 0.44]} scale={[0.55, 0.4, 0.38]}>
          <sphereGeometry args={[0.32, 24, 24]} />
        </mesh>

        {/* Left ear outer */}
        <mesh material={furDarkMat} position={[-0.44, 0.50, 0]} scale={[0.9, 1, 0.7]}>
          <sphereGeometry args={[0.22, 20, 20]} />
        </mesh>
        {/* Left ear inner */}
        <mesh material={earInnerMat} position={[-0.44, 0.50, 0.06]} scale={[0.55, 0.65, 0.5]}>
          <sphereGeometry args={[0.22, 20, 20]} />
        </mesh>

        {/* Right ear outer */}
        <mesh material={furDarkMat} position={[0.44, 0.50, 0]} scale={[0.9, 1, 0.7]}>
          <sphereGeometry args={[0.22, 20, 20]} />
        </mesh>
        {/* Right ear inner */}
        <mesh material={earInnerMat} position={[0.44, 0.50, 0.06]} scale={[0.55, 0.65, 0.5]}>
          <sphereGeometry args={[0.22, 20, 20]} />
        </mesh>

        {/* Left eye */}
        <mesh material={eyeMat} position={[-0.21, 0.06, 0.51]}>
          <sphereGeometry args={[0.10, 16, 16]} />
        </mesh>
        {/* Left eye shine */}
        <mesh material={shineMat} position={[-0.17, 0.10, 0.59]}>
          <sphereGeometry args={[0.032, 10, 10]} />
        </mesh>

        {/* Right eye */}
        <mesh material={eyeMat} position={[0.21, 0.06, 0.51]}>
          <sphereGeometry args={[0.10, 16, 16]} />
        </mesh>
        {/* Right eye shine */}
        <mesh material={shineMat} position={[0.25, 0.10, 0.59]}>
          <sphereGeometry args={[0.032, 10, 10]} />
        </mesh>

        {/* Nose */}
        <mesh material={noseMat} position={[0, -0.06, 0.60]}>
          <sphereGeometry args={[0.072, 12, 12]} />
        </mesh>

        {/* Left blush */}
        <mesh material={blushMat} position={[-0.32, -0.04, 0.47]}>
          <sphereGeometry args={[0.13, 12, 12]} />
        </mesh>
        {/* Right blush */}
        <mesh material={blushMat} position={[0.32, -0.04, 0.47]}>
          <sphereGeometry args={[0.13, 12, 12]} />
        </mesh>
      </group>

      {/* ── SCARF ──────────────────────────────────────── */}
      <mesh material={scarfMat} position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.13, 10, 48]} />
      </mesh>
      {/* Scarf knot/front detail */}
      <mesh material={scarfMat} position={[0, 0.44, 0.42]} scale={[0.7, 0.5, 0.5]}>
        <sphereGeometry args={[0.22, 12, 12]} />
      </mesh>

      {/* ── LEFT ARM ───────────────────────────────────── */}
      <group ref={leftArmRef} position={[-0.72, 0.18, 0]}>
        <mesh material={furMat} position={[0, -0.22, 0]} scale={[0.7, 1.1, 0.65]}>
          <sphereGeometry args={[0.28, 16, 16]} />
        </mesh>
        {/* Paw */}
        <mesh material={furDarkMat} position={[0, -0.50, 0.06]} scale={[0.85, 0.6, 0.75]}>
          <sphereGeometry args={[0.18, 14, 14]} />
        </mesh>
      </group>

      {/* ── RIGHT ARM ──────────────────────────────────── */}
      <group ref={rightArmRef} position={[0.72, 0.18, 0]}>
        <mesh material={furMat} position={[0, -0.22, 0]} scale={[0.7, 1.1, 0.65]}>
          <sphereGeometry args={[0.28, 16, 16]} />
        </mesh>
        {/* Paw */}
        <mesh material={furDarkMat} position={[0, -0.50, 0.06]} scale={[0.85, 0.6, 0.75]}>
          <sphereGeometry args={[0.18, 14, 14]} />
        </mesh>
      </group>

      {/* ── LEFT LEG ───────────────────────────────────── */}
      <group ref={leftLegRef} position={[-0.32, -0.72, 0]}>
        <mesh material={furMat} position={[0, -0.20, 0]} scale={[0.72, 1.0, 0.7]}>
          <sphereGeometry args={[0.28, 16, 16]} />
        </mesh>
        {/* Foot */}
        <mesh material={furDarkMat} position={[0, -0.48, 0.1]} scale={[0.9, 0.55, 1.1]}>
          <sphereGeometry args={[0.2, 14, 14]} />
        </mesh>
      </group>

      {/* ── RIGHT LEG ──────────────────────────────────── */}
      <group ref={rightLegRef} position={[0.32, -0.72, 0]}>
        <mesh material={furMat} position={[0, -0.20, 0]} scale={[0.72, 1.0, 0.7]}>
          <sphereGeometry args={[0.28, 16, 16]} />
        </mesh>
        {/* Foot */}
        <mesh material={furDarkMat} position={[0, -0.48, 0.1]} scale={[0.9, 0.55, 1.1]}>
          <sphereGeometry args={[0.2, 14, 14]} />
        </mesh>
      </group>

      {/* ── BEAR GLOW under feet ───────────────────────── */}
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color={PAL.teal} transparent opacity={0.18}
          depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// SCENE
// ─────────────────────────────────────────────────────────────
function Scene({
  scrollRef,
  velocityRef,
}: {
  scrollRef:   React.MutableRefObject<number>
  velocityRef: React.MutableRefObject<number>
}) {
  return (
    <>
      {/* Lighting — warm key + cool fill to make bear pop */}
      <ambientLight intensity={0.70} />
      <pointLight position={[ 4,  5,  4]} intensity={3.0} color={PAL.coral}  />
      <pointLight position={[-4, -1, -3]} intensity={2.2} color={PAL.teal}   />
      <pointLight position={[ 0,  3,  5]} intensity={1.8} color="#ffffff"    />
      <pointLight position={[ 0, -3,  2]} intensity={0.8} color={PAL.violet} />
      <pointLight position={[-3,  4, -1]} intensity={0.6} color={PAL.lemon}  />

      {/* Atmospheric star field */}
      <ConstellationField scrollRef={scrollRef} velocityRef={velocityRef} />

      {/* 3D bear mascot */}
      <SunnyBear scrollRef={scrollRef} velocityRef={velocityRef} />

      {/* Sparkles — atmospheric depth */}
      <Sparkles count={700} scale={12} size={0.55} speed={0.20} opacity={0.60} color={PAL.lav}    />
      <Sparkles count={400} scale={14} size={0.38} speed={0.14} opacity={0.45} color={PAL.teal}   />
      <Sparkles count={250} scale={9}  size={0.28} speed={0.28} opacity={0.40} color={PAL.coral}  />
      <Sparkles count={180} scale={10} size={0.22} speed={0.17} opacity={0.32} color={PAL.violet} />
    </>
  )
}

// ─────────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────────
export default function HeroCanvas({
  scrollRef,
  velocityRef,
}: {
  scrollRef:   React.MutableRefObject<number>
  velocityRef: React.MutableRefObject<number>
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 7.5], fov: 52 }}
      gl={{
        antialias:           true,
        alpha:               true,
        toneMapping:         THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.55,
      }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene scrollRef={scrollRef} velocityRef={velocityRef} />
      </Suspense>
    </Canvas>
  )
}
