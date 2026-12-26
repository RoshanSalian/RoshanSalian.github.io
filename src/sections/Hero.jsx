import React, { Suspense } from 'react'
import HackerRoom from '../components/HackerRoom'
import CanvasLoader from '../components/CanvasLoader'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei';
import { useMediaQuery } from 'react-responsive';
import { calculateSizes } from '../constants';
import GeminiLogo from '../components/GeminiLogo.jsx';
import ReactLogo from '../components/ReactLogo.jsx';
import PythonLogo from '../components/PythonLogo.jsx';
import ClaudeLogo from '../components/ClaudeLogo.jsx';
import HeroCamera from '../components/HeroCamera.jsx';
import Button from '../components/Button.jsx';

const Hero = () => {
    const isSmall = useMediaQuery({ maxWidth: 440 })
    const isMobile = useMediaQuery({ maxWidth: 768 })
    const isTablet = useMediaQuery({ maxWidth: 1024 })

    const sizes = calculateSizes(isSmall, isMobile, isTablet) 
    const logoScale = isSmall ? 0.55 : isMobile ? 0.7 : 1
    const bottomZScale = isSmall || isMobile ? 0.7 : 1
  return (
    <section className='min-h-screen w-full flex flex-col relative' id='home'>
        <div className='w-full mx-auto flex flex-col sm:mt-36 mt-24 c-space gap-3'>
            <p className='sm:text-3xl text-2xl font-medium text-white text-center font-general-sans'>Hi, I am Roshan <span className='waving-hand '>👋</span></p>
            <p className='hero_tag text-gray_gradient text-center font-general-sans'>I code when I'm not sleeping</p>
        </div>

        <div className='w-full h-full absolute inset-0'>
            <Canvas className='w-full h-full'>
                <Suspense fallback={<CanvasLoader />}>
                    <PerspectiveCamera makeDefault position={[0, 0, 20]} />  
                    <HeroCamera isMobile={isMobile}>
                        <HackerRoom 
                            scale={sizes.deskScale } 
                            position={sizes.deskPosition} 
                            rotation={[0.3, -Math.PI, 0]}
                        />
                    </HeroCamera>
                    <group>
                        <GeminiLogo position={sizes.targetPosition} scale={0.62 * logoScale * bottomZScale} />
                        <ReactLogo position={sizes.reactLogoPosition} scale={0.36 * logoScale}/>
                        <PythonLogo position={sizes.ringPosition} scale={0.78 * logoScale}/>
                        <ClaudeLogo position={sizes.cubePosition} scale={0.72 * logoScale * bottomZScale}/>
                    </group>
                    <ambientLight intensity={1} /> 
                    <directionalLight position={[10, 12, 10]} intensity={2.5} /> 
                    <directionalLight position={[-10, 5, 10]} intensity={1.5} /> 
                </Suspense> 
            </Canvas>
        </div>

        <div className='absolute bottom-7 left-0 right-0 z-10 c-space'>
            <a href='#about' className='w-fit'>
                <Button name="Work Together" isBeam containerClass="sm:w-fit w-full sm:min-w-96" />
            </a> 
        </div>
    </section>
  )
}

export default Hero