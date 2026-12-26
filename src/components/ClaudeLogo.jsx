import React, { useRef } from 'react'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

// Voxel-style Claude Code mascot ("Clawd")
const ClaudeLogo = (props) => {
  const logoRef = useRef()
  const p = 0.24
  const depth = 0.55
  const orange = '#D97757'
  const dark = '#1A1A1A'

  const blocks = [
    // Main head/body (9 wide x 5 tall)
    { pos: [0, 0.5 * p, 0], size: [9 * p, 5 * p, depth], color: orange },
    // Side arms (1 wide x 1 tall sticking out each side)
    { pos: [-5 * p, -0.5 * p, 0], size: [1.1 * p, 1.3 * p, depth], color: orange },
    { pos: [5 * p, -0.5 * p, 0], size: [1.1 * p, 1.3 * p, depth], color: orange },
    // 4 legs
    { pos: [-3.5 * p, -2.6 * p, 0], size: [1.1 * p, 1.4 * p, depth * 0.85], color: orange },
    { pos: [-1.8 * p, -2.6 * p, 0], size: [1.1 * p, 1.4 * p, depth * 0.85], color: orange },
    { pos: [1.8 * p, -2.6 * p, 0], size: [1.1 * p, 1.4 * p, depth * 0.85], color: orange },
    { pos: [3.5 * p, -2.6 * p, 0], size: [1.1 * p, 1.4 * p, depth * 0.85], color: orange },
    // Eyes (front)
    { pos: [-2.1 * p, 0.85 * p, depth / 2 + 0.015], size: [0.95 * p, 1.2 * p, 0.04], color: dark },
    { pos: [2.1 * p, 0.85 * p, depth / 2 + 0.015], size: [0.95 * p, 1.2 * p, 0.04], color: dark },
    // Eyes (back)
    { pos: [-2.1 * p, 0.85 * p, -(depth / 2 + 0.015)], size: [0.95 * p, 1.2 * p, 0.04], color: dark },
    { pos: [2.1 * p, 0.85 * p, -(depth / 2 + 0.015)], size: [0.95 * p, 1.2 * p, 0.04], color: dark },
  ]

  useFrame((state) => {
    if (logoRef.current) {
      logoRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.35
    }
  })

  return (
    <Float floatIntensity={1} speed={2} rotationIntensity={0.35}>
      <group {...props} ref={logoRef} scale={props.scale ?? 0.9}>
        {blocks.map(({ pos, size, color }, i) => (
          <mesh key={i} position={pos}>
            <boxGeometry args={size} />
            <meshStandardMaterial
              color={color}
              roughness={color === orange ? 0.38 : 0.6}
              metalness={color === orange ? 0.08 : 0.05}
            />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default ClaudeLogo
