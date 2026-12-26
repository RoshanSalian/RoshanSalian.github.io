import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Target = (props) => {
    const targetRef = useRef();
    const scene = useGLTF('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/target-stand/model.gltf')
    
    useGSAP(() => {
        gsap.to(targetRef.current.rotation, {
            y: Math.PI * 2,
            duration: 2,
            repeat: -1,
            ease: 'linear'
        })
    })
    return (
    <mesh {...props} ref={targetRef}>
        <primitive object={scene}/>
    </mesh>
  )
}

export default Target;