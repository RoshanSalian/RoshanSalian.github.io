import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Float, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const GeminiLogo = (props) => {
  const logoRef = useRef()
  const texture = useTexture('/assets/gemini.png')

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace
  }, [texture])

  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    const r = 1.55
    const c = 0.2
    shape.moveTo(0, r)
    shape.quadraticCurveTo(c, c, r, 0)
    shape.quadraticCurveTo(c, -c, 0, -r)
    shape.quadraticCurveTo(-c, -c, -r, 0)
    shape.quadraticCurveTo(-c, c, 0, r)

    const extrudeGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.08,
      bevelSegments: 10,
      curveSegments: 40,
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

    return extrudeGeometry
  }, [])

  useFrame((state, delta) => {
    if (logoRef.current) {
      logoRef.current.rotation.y += delta * 0.5
      logoRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1) * 0.06
    }
  })

  return (
    <Float floatIntensity={1} speed={2} rotationIntensity={0.35}>
      <group {...props} ref={logoRef} scale={props.scale ?? 0.85}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            map={texture}
            emissive="#ffffff"
            emissiveMap={texture}
            emissiveIntensity={0.35}
            roughness={0.22}
            metalness={0.12}
          />
        </mesh>
      </group>
    </Float>
  )
}

export default GeminiLogo
