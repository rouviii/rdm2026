import { Suspense, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { createPitchTexture } from './pitchTexture'
import { Crest3D } from './Crest3D'

function Field() {
  const { texture, length, width } = useMemo(() => createPitchTexture(), [])

  return (
    <group>
      {/* stadium apron beneath the pitch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <circleGeometry args={[46, 64]} />
        <meshStandardMaterial color="#04170d" roughness={1} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[length, width]} />
        <meshStandardMaterial map={texture} roughness={0.9} metalness={0} />
      </mesh>

      {/* goals */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (length / 2 - 0.2), 0, 0]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[0.15, 2.4, 7.32]} />
            <meshStandardMaterial color="#f0fbf3" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Floodlights() {
  const positions: [number, number, number][] = [
    [-58, 0, -34],
    [58, 0, -34],
    [-58, 0, 34],
    [58, 0, 34],
  ]

  return (
    <>
      {positions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 11, 0]}>
            <cylinderGeometry args={[0.35, 0.45, 22, 10]} />
            <meshStandardMaterial color="#0b3d1e" roughness={0.6} />
          </mesh>
          <mesh position={[0, 22.5, 0]}>
            <boxGeometry args={[3.2, 1.6, 0.6]} />
            <meshStandardMaterial
              color="#c3f04d"
              emissive="#c3f04d"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          <pointLight
            position={[0, 22, 0]}
            intensity={220}
            distance={90}
            decay={2}
            color="#bff5cf"
          />
        </group>
      ))}
    </>
  )
}

const BASE_CAMERA_POS = new THREE.Vector3(0, 24, 28)

function LiveCamera() {
  const { camera } = useThree()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    camera.position.x = BASE_CAMERA_POS.x + Math.sin(t * 0.12) * 2.2
    camera.position.y = BASE_CAMERA_POS.y + Math.sin(t * 0.2) * 0.6
    camera.lookAt(0, 0, 0)
  })
  return null
}

export function PitchScene({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 24, 28], fov: 42, near: 0.1, far: 300 }}
      >
        <color attach="background" args={['#041b0f']} />
        <fog attach="fog" args={['#041b0f', 40, 130]} />

        <ambientLight intensity={0.55} color="#bfe9cc" />
        <directionalLight
          position={[-20, 35, 10]}
          intensity={1.1}
          color="#eafff0"
        />

        <Suspense fallback={null}>
          <group rotation={[0, -0.12, 0]}>
            <Field />
            <Floodlights />
            <Crest3D />
            <Sparkles
              count={60}
              scale={[70, 20, 50]}
              position={[0, 6, 0]}
              size={2}
              speed={0.15}
              opacity={0.35}
              color="#c3f04d"
            />
          </group>
          <LiveCamera />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.65}
              luminanceThreshold={0.35}
              luminanceSmoothing={0.2}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.25} darkness={0.85} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
