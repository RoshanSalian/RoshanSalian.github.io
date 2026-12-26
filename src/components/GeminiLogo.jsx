import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const GeminiLogo = (props) => {
  const logoRef = useRef()

  const { geometry, texture } = useMemo(() => {
    const shape = new THREE.Shape()
    const r = 1.5
    const c = 0.22
    shape.moveTo(0, r)
    shape.bezierCurveTo(c, c, c, c, r, 0)
    shape.bezierCurveTo(c, -c, c, -c, 0, -r)
    shape.bezierCurveTo(-c, -c, -c, -c, -r, 0)
    shape.bezierCurveTo(-c, c, -c, c, 0, r)

    const extrudeGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 10,
      curveSegments: 36,
    })
    extrudeGeometry.center()
    extrudeGeometry.computeBoundingBox()
    const { min, max } = extrudeGeometry.boundingBox
    const sizeX = max.x - min.x || 1
    const sizeY = max.y - min.y || 1
    const pos = extrudeGeometry.attributes.position
    const uv = extrudeGeometry.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) - min.x) / sizeX, (pos.getY(i) - min.y) / sizeY)
    }
    uv.needsUpdate = true

    // Updated 4-color Google Gemini sparkle gradient
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#4285F4'
    ctx.fillRect(0, 0, 512, 512)

    const drawSpot = (x, y, radius, color) => {
      const g = ctx.createRadialGradient(x, y, 10, x, y, radius)
      g.addColorStop(0, color)
      g.addColorStop(1, 'rgba(66, 133, 244, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 512, 512)
    }

    drawSpot(256, 20, 320, '#34A853')
    drawSpot(100, 390, 310, '#FBBC05')
    drawSpot(420, 140, 300, '#EA4335')
    drawSpot(410, 410, 340, '#4285F4')

    const canvasTexture = new THREE.CanvasTexture(canvas)
    canvasTexture.colorSpace = THREE.SRGBColorSpace

    return { geometry: extrudeGeometry, texture: canvasTexture }
  }, [])

  useFrame((state, delta) => {
    if (logoRef.current) {
      logoRef.current.rotation.y += delta * 0.55
      logoRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1) * 0.08
    }
  })

  return (
    <Float floatIntensity={1} speed={2} rotationIntensity={0.35}>
      <group {...props} ref={logoRef} scale={0.78}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            map={texture}
            emissive="#4285F4"
            emissiveIntensity={0.14}
            roughness={0.22}
            metalness={0.2}
          />
        </mesh>
      </group>
    </Float>
  )
}

export default GeminiLogo
