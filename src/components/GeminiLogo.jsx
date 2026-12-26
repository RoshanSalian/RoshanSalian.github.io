import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const GeminiLogo = (props) => {
  const logoRef = useRef()

  const { geometry, texture } = useMemo(() => {
    const shape = new THREE.Shape()
    const r = 1.6
    shape.moveTo(0, r)
    shape.quadraticCurveTo(0, 0, r, 0)
    shape.quadraticCurveTo(0, 0, 0, -r)
    shape.quadraticCurveTo(0, 0, -r, 0)
    shape.quadraticCurveTo(0, 0, 0, r)

    const extrudeGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 8,
      curveSegments: 32,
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

    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 256, 256)
    grad.addColorStop(0, '#4285F4')
    grad.addColorStop(0.5, '#9B72CB')
    grad.addColorStop(1, '#D96570')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 256, 256)

    const canvasTexture = new THREE.CanvasTexture(canvas)
    canvasTexture.colorSpace = THREE.SRGBColorSpace

    return { geometry: extrudeGeometry, texture: canvasTexture }
  }, [])

  useFrame((state, delta) => {
    if (logoRef.current) {
      logoRef.current.rotation.y += delta * 0.6
      logoRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.1
    }
  })

  return (
    <Float floatIntensity={1} speed={2} rotationIntensity={0.4}>
      <group {...props} ref={logoRef} scale={1.15}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            map={texture}
            emissive="#4285F4"
            emissiveIntensity={0.18}
            roughness={0.25}
            metalness={0.25}
          />
        </mesh>
      </group>
    </Float>
  )
}

export default GeminiLogo
