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

const extrudeOpts = {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.06,
  bevelSize: 0.05,
  bevelSegments: 5,
  curveSegments: 16,
}

const PythonLogo = (props) => {
  const logoRef = useRef()

  const { blueTop, blueBody, yellowBottom, yellowBody } = useMemo(() => {
    return {
      blueTop: new THREE.ExtrudeGeometry(createRoundedRect(-0.55, 0.06, 1.1, 0.94, 0.28), extrudeOpts),
      blueBody: new THREE.ExtrudeGeometry(createRoundedRect(-1.02, -0.45, 1.56, 0.62, 0.28), extrudeOpts),
      yellowBottom: new THREE.ExtrudeGeometry(createRoundedRect(-0.55, -1.0, 1.1, 0.94, 0.28), extrudeOpts),
      yellowBody: new THREE.ExtrudeGeometry(createRoundedRect(-0.54, -0.17, 1.56, 0.62, 0.28), extrudeOpts),
    }
  }, [])

  useFrame((state) => {
    if (logoRef.current) {
      logoRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.35
    }
  })

  return (
    <Float floatIntensity={1} speed={1.8} rotationIntensity={0.35}>
      <group {...props} ref={logoRef} scale={0.78}>
        {/* Blue snake */}
        <mesh geometry={blueTop} position={[0, 0, -0.11]}>
          <meshStandardMaterial color="#3776AB" emissive="#1f4e78" emissiveIntensity={0.25} roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh geometry={blueBody} position={[0, 0, -0.11]}>
          <meshStandardMaterial color="#3776AB" emissive="#1f4e78" emissiveIntensity={0.25} roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Blue eye */}
        <mesh position={[-0.24, 0.7, 0.19]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} roughness={0.15} />
        </mesh>

        {/* Yellow snake */}
        <mesh geometry={yellowBottom} position={[0, 0, -0.11]}>
          <meshStandardMaterial color="#FFD43B" emissive="#b58d00" emissiveIntensity={0.22} roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh geometry={yellowBody} position={[0, 0, -0.11]}>
          <meshStandardMaterial color="#FFD43B" emissive="#b58d00" emissiveIntensity={0.22} roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Yellow eye */}
        <mesh position={[0.24, -0.7, 0.19]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  )
}

export default PythonLogo
