import React, { useRef } from 'react'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const RAYS = [
  { angle: 0, length: 1.5, width: 0.24 },
  { angle: 0.52, length: 1.28, width: 0.2 },
  { angle: 1.05, length: 1.48, width: 0.23 },
  { angle: 1.57, length: 1.22, width: 0.2 },
  { angle: 2.09, length: 1.52, width: 0.24 },
  { angle: 2.62, length: 1.32, width: 0.21 },
  { angle: 3.14, length: 1.48, width: 0.23 },
  { angle: 3.67, length: 1.26, width: 0.2 },
  { angle: 4.19, length: 1.52, width: 0.24 },
  { angle: 4.71, length: 1.24, width: 0.2 },
  { angle: 5.24, length: 1.46, width: 0.23 },
  { angle: 5.76, length: 1.3, width: 0.21 },
]

const ClaudeLogo = (props) => {
  const logoRef = useRef()

  useFrame((_, delta) => {
    if (logoRef.current) {
      logoRef.current.rotation.z -= delta * 0.25
    }
  })

  return (
    <Float floatIntensity={1} speed={2} rotationIntensity={0.4}>
      <group {...props} ref={logoRef} scale={0.75}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.22, 24]} />
          <meshStandardMaterial color="#D97757" roughness={0.35} metalness={0.1} />
        </mesh>
        {RAYS.map(({ angle, length, width }, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * (length / 2), Math.sin(angle) * (length / 2), 0]}
            rotation={[0, 0, angle - Math.PI / 2]}
          >
            <capsuleGeometry args={[width / 2, length - width, 6, 12]} />
            <meshStandardMaterial color="#D97757" roughness={0.35} metalness={0.1} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default ClaudeLogo
