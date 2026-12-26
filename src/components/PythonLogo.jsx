import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const createRoundedRect = (x, y, w, h, r) => {
  const s = new THREE.Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

const blueOpts = {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.04,
  bevelSegments: 5,
  curveSegments: 16,
}

const yellowOpts = {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.04,
  bevelSegments: 5,
  curveSegments: 16,
}

const PythonLogo = (props) => {
  const logoRef = useRef()

  const { blueTop, blueBody, yellowBottom, yellowBody } = useMemo(() => {
    // Non-overlapping merged-look shapes offset slightly in Z to prevent z-fighting
    return {
      blueTop: new THREE.ExtrudeGeometry(createRoundedRect(-0.54, 0.09, 1.08, 0.9, 0.26), blueOpts),
      blueBody: new THREE.ExtrudeGeometry(createRoundedRect(-1.02, -0.44, 1.04, 0.62, 0.24), blueOpts),
      yellowBottom: new THREE.ExtrudeGeometry(createRoundedRect(-0.54, -0.99, 1.08, 0.9, 0.26), yellowOpts),
      yellowBody: new THREE.ExtrudeGeometry(createRoundedRect(-0.02, -0.18, 1.04, 0.62, 0.24), yellowOpts),
    }
  }, [])

  useFrame((state) => {
    if (logoRef.current) {
      logoRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.35
    }
  })

  return (
    <Float floatIntensity={1} speed={1.8} rotationIntensity={0.35}>
      <group {...props} ref={logoRef} scale={props.scale ?? 0.78}>
        {/* Blue snake (slightly forward so no coplanar Z-fighting) */}
        <mesh geometry={blueTop} position={[0, 0, -0.1]}>
          <meshStandardMaterial color="#3776AB" emissive="#1f4e78" emissiveIntensity={0.25} roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh geometry={blueBody} position={[0, 0, -0.1]}>
          <meshStandardMaterial color="#3776AB" emissive="#1f4e78" emissiveIntensity={0.25} roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Blue eye */}
        <mesh position={[-0.24, 0.72, 0.19]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} roughness={0.15} />
        </mesh>

        {/* Yellow snake (slightly back so no coplanar Z-fighting) */}
        <mesh geometry={yellowBottom} position={[0, 0, -0.12]}>
          <meshStandardMaterial color="#FFD43B" emissive="#b58d00" emissiveIntensity={0.22} roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh geometry={yellowBody} position={[0, 0, -0.12]}>
          <meshStandardMaterial color="#FFD43B" emissive="#b58d00" emissiveIntensity={0.22} roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Yellow eye */}
        <mesh position={[0.24, -0.72, 0.17]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  )
}

export default PythonLogo
