import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Shield outline traced from the flat SVG crest (Logo.tsx), reused here so
// the nav/footer icon and this extruded badge read as the same mark.
const SVG_HEIGHT_SPAN = 208 - 6 // 202
const SVG_CENTER_Y = (6 + 208) / 2 // 107

function makeShieldShape(targetHeight: number) {
  const s = targetHeight / SVG_HEIGHT_SPAN
  const x = (vx: number) => (vx - 100) * s
  const y = (vy: number) => (SVG_CENTER_Y - vy) * s

  const shape = new THREE.Shape()
  shape.moveTo(x(100), y(6))
  shape.lineTo(x(186), y(36))
  shape.lineTo(x(186), y(104))
  shape.bezierCurveTo(x(186), y(148), x(156), y(182), x(100), y(208))
  shape.bezierCurveTo(x(44), y(182), x(14), y(148), x(14), y(104))
  shape.lineTo(x(14), y(36))
  shape.closePath()

  const bbox = {
    minX: x(14),
    maxX: x(186),
    minY: y(208),
    maxY: y(6),
  }
  return { shape, bbox }
}

function planarUVGenerator(bbox: { minX: number; maxX: number; minY: number; maxY: number }) {
  const w = bbox.maxX - bbox.minX
  const h = bbox.maxY - bbox.minY
  const uv = (vx: number, vy: number) => new THREE.Vector2((vx - bbox.minX) / w, (vy - bbox.minY) / h)

  return {
    generateTopUV(
      _geometry: THREE.BufferGeometry,
      vertices: number[],
      a: number,
      b: number,
      c: number,
    ) {
      return [
        uv(vertices[a * 3], vertices[a * 3 + 1]),
        uv(vertices[b * 3], vertices[b * 3 + 1]),
        uv(vertices[c * 3], vertices[c * 3 + 1]),
      ]
    },
    generateBottomUV(
      geometry: THREE.BufferGeometry,
      vertices: number[],
      a: number,
      b: number,
      c: number,
    ) {
      return this.generateTopUV(geometry, vertices, a, b, c)
    },
    generateSideWallUV(
      _geometry: THREE.BufferGeometry,
      vertices: number[],
      a: number,
      b: number,
      c: number,
      d: number,
    ) {
      const v = (i: number) => (vertices[i * 3 + 1] - bbox.minY) / h
      return [
        new THREE.Vector2(0, v(a)),
        new THREE.Vector2(1, v(b)),
        new THREE.Vector2(1, v(c)),
        new THREE.Vector2(0, v(d)),
      ]
    },
  }
}

/** Face texture: green enamel field + crest lettering, drawn to match Logo.tsx. */
function useCrestFaceTextures() {
  return useMemo(() => {
    const w = 680
    const h = Math.round((w * SVG_HEIGHT_SPAN) / (186 - 14))
    const draw = (target: HTMLCanvasElement, emissiveOnly: boolean) => {
      const ctx = target.getContext('2d')!
      target.width = w
      target.height = h

      if (!emissiveOnly) {
        const grad = ctx.createLinearGradient(0, 0, 0, h)
        grad.addColorStop(0, '#2fb861')
        grad.addColorStop(0.55, '#157a41')
        grad.addColorStop(1, '#062712')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)

        ctx.strokeStyle = 'rgba(240,251,243,0.35)'
        ctx.lineWidth = w * 0.012
        ctx.strokeRect(w * 0.09, h * 0.09, w * 0.82, h * 0.82)

        ctx.strokeStyle = 'rgba(240,251,243,0.3)'
        ctx.lineWidth = w * 0.008
        ctx.beginPath()
        ctx.moveTo(w * 0.5, h * 0.56)
        ctx.lineTo(w * 0.5, h * 0.83)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(w * 0.5, h * 0.66, w * 0.08, 0, Math.PI * 2)
        ctx.stroke()
      } else {
        ctx.clearRect(0, 0, w, h)
      }

      ctx.textAlign = 'center'
      ctx.fillStyle = emissiveOnly ? '#000000' : '#f6fff9'
      ctx.font = `700 ${w * 0.3}px "Space Grotesk", sans-serif`
      if (!emissiveOnly) ctx.fillText('A', w * 0.5, h * 0.42)

      ctx.font = `600 ${w * 0.075}px "Space Grotesk", sans-serif`
      ctx.fillStyle = emissiveOnly ? '#000000' : '#d3f7dd'
      if (!emissiveOnly) ctx.fillText('FC', w * 0.5, h * 0.5)

      ctx.font = `600 ${w * 0.068}px sans-serif`
      ctx.fillStyle = emissiveOnly ? '#c8f24d' : '#c3f04d'
      ctx.fillText('ALTSTETTEN', w * 0.5, h * 0.755)

      ctx.font = `500 ${w * 0.05}px sans-serif`
      ctx.fillStyle = emissiveOnly ? '#3a5f45' : '#9be9b1'
      ctx.fillText('EST. 1919', w * 0.5, h * 0.86)
    }

    const colorCanvas = document.createElement('canvas')
    draw(colorCanvas, false)
    const emissiveCanvas = document.createElement('canvas')
    draw(emissiveCanvas, true)

    const colorTex = new THREE.CanvasTexture(colorCanvas)
    colorTex.colorSpace = THREE.SRGBColorSpace
    const emissiveTex = new THREE.CanvasTexture(emissiveCanvas)
    emissiveTex.colorSpace = THREE.SRGBColorSpace

    return { colorTex, emissiveTex }
  }, [])
}

export function Crest3D({ position = [0, 9, 0] as [number, number, number] }) {
  const group = useRef<THREE.Group>(null)
  const { colorTex, emissiveTex } = useCrestFaceTextures()

  const geometry = useMemo(() => {
    const height = 5
    const { shape, bbox } = makeShieldShape(height)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.82,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.1,
      bevelSegments: 5,
      steps: 1,
      curveSegments: 24,
      UVGenerator: planarUVGenerator(bbox),
    })
    geo.center()
    return geo
  }, [])

  const materials = useMemo(
    () => [
      // index 0: front/back caps — the enamel face with the crest artwork
      new THREE.MeshPhysicalMaterial({
        map: colorTex,
        emissiveMap: emissiveTex,
        emissive: new THREE.Color('#c8f24d'),
        emissiveIntensity: 1.6,
        metalness: 0.35,
        roughness: 0.28,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      }),
      // index 1: extruded rim/sides — brushed metal green
      new THREE.MeshPhysicalMaterial({
        color: '#0f5c33',
        metalness: 0.7,
        roughness: 0.38,
        clearcoat: 0.3,
      }),
    ],
    [colorTex, emissiveTex],
  )

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.25) * 0.35
      group.current.position.y = position[1] + Math.sin(t * 0.6) * 0.25
    }
  })

  return (
    <group ref={group} position={position}>
      <mesh geometry={geometry} material={materials} castShadow receiveShadow />
      <pointLight position={[0, 3, 6]} intensity={60} distance={30} decay={2} color="#eafff0" />
      <pointLight position={[-6, 2, -2]} intensity={30} distance={30} decay={2} color="#c8f24d" />
    </group>
  )
}
