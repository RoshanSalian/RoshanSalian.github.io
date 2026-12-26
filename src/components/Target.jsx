import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Target = (props) => {
    const targetRef = useRef();

    useGSAP(() => {
        gsap.to(targetRef.current.rotation, {
            y: Math.PI * 2,
            duration: 2,
            repeat: -1,
            ease: 'linear'
        })
    })
    return (
    <group {...props} ref={targetRef}>
        <mesh position={[0, -0.6, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 1.8, 16]} />
            <meshStandardMaterial color="#8c8c8c" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, -1.5, 0]}>
            <cylinderGeometry args={[0.5, 0.55, 0.12, 32]} />
            <meshStandardMaterial color="#555555" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.9, 0.9, 0.12, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        <mesh position={[0.07, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.9, 0.9, 0.02, 32]} />
            <meshStandardMaterial color="#e53935" roughness={0.4} />
        </mesh>
        <mesh position={[0.08, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.62, 0.62, 0.02, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
        <mesh position={[0.09, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
            <meshStandardMaterial color="#e53935" roughness={0.4} />
        </mesh>
        <mesh position={[0.1, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.02, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
    </group>
  )
}

export default Target;