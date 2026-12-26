import React, { useEffect } from 'react'
import Globe from 'react-globe.gl'
import Button from '../components/Button'

 
 const About = () => {
    const [isCopiedMobile, setIsCopiedMobile] = React.useState(false)
    const [isCopiedEmail, setIsCopiedEmail] = React.useState(false)
    const [showMumbaiPin, setShowMumbaiPin] = React.useState(false)
    const globeRef = React.useRef(null)

    const MUMBAI = { lat: 19.076, lng: 72.8777 }

    const handleGlobeReady = () => {
        const globe = globeRef.current
        if (!globe) return

        const controls = globe.controls()
        controls.autoRotate = true
        controls.autoRotateSpeed = 6
        controls.enableZoom = false

        // Start on the far side of the Earth so the spin is clearly visible
        globe.pointOfView({ lat: 15, lng: -110, altitude: 2.4 }, 0)

        setTimeout(() => {
            if (!globeRef.current) return
            controls.autoRotate = false
            globeRef.current.pointOfView({ lat: MUMBAI.lat, lng: MUMBAI.lng, altitude: 1.6 }, 1800)
        }, 2200)

        setTimeout(() => {
            setShowMumbaiPin(true)
        }, 4000)
    }

    const handleCopy = (data) => {
        navigator.clipboard.writeText(data).then(() => {
            if (data === 'roshan2salian1997@gmail.com') {
              console.log('Email copied');
              setIsCopiedEmail(true);
              setTimeout(() => {
                setIsCopiedEmail(false);
              }, 2000);
            } else {
              console.log('Number copied');
              setIsCopiedMobile(true);
              setTimeout(() => {
                setIsCopiedMobile(false);
              }, 2000);
            }
          });
    }
    const calculateAge = (birthdate) => {
        const now = new Date();
        const birth = new Date(birthdate);
        const ageInMilliseconds = now - birth;
        const ageInYears = ageInMilliseconds / (1000 * 60 * 60 * 24 * 365.25);
        return ageInYears.toFixed(8);
    };

    const birthdate = '1997-07-05T00:00:00Z';
    const [age, setAge] = React.useState(() => calculateAge(birthdate));

    useEffect(() => {
        const updateAgeCounter = () => {
          setAge(calculateAge(birthdate));
        };
        updateAgeCounter();
        const intervalId = setInterval(updateAgeCounter, 100); // Update smoothly for 8 decimal places
        return () => clearInterval(intervalId); // Cleanup interval on component unmount
      }, []);

   return (
     <section className='c-space my-20' id='about'>
        <div className='grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full'>
            <div className='col-span-1 xl:row-span-3'>
                <div className='grid-container'>
                    <img src='/assets/grid1.png' alt='grid-1' className='w-full sm:h-[276px] h-fit object-contain'/>
                    <div>
                        <p className='grid-headtext'>Hi, I am Roshan Salian</p>
                        <p className='grid-subtext text-justify'><span>{age}</span> year old software engineer with 3 years of experience with focus on Python and Javascript, I love working on Full-Stack projects. I completed M.Tech from NITK in 2021 and did B.E. from Mumbai university in 2019.</p>
                    </div>
                </div>
            </div>
            <div className='col-span-1 xl:row-span-3'>
                <div className='grid-container'>
                    <img src='/assets/grid2.png' alt='grid-2' className='w-full sm:h-[276px] h-fit object-contain'/>
                    <div className='grid-headtext'>
                        Tech Stack
                    </div>
                    <div className='grid-subtext text-justify'>
                        I specialise in JS/TS based full-stack tech, with a focus on React and Next.JS. Professionally, I work on a Python based project. I also have experience in C++ (mostly used it for DSA).
                    </div>
                </div>
            </div>

            <div className='col-span-1 xl:row-span-4'>
                <div className='grid-container'>
                    <div className='rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center'>
                        <Globe
                            ref={globeRef}
                            onGlobeReady={handleGlobeReady}
                            height={326}
                            width={326}
                            backgroundColor='rgba(0,0,0,0)'
                            backgroundImageOpacity={0.5}
                            showAtmosphere
                            showGraticules
                            globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
                            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                            pointsData={showMumbaiPin ? [{
                                lat: MUMBAI.lat,
                                lng: MUMBAI.lng,
                                size: 0.45,
                                color: '#ef4444'
                            }] : []}
                            pointAltitude={0.18}
                            pointRadius={0.85}
                            pointColor="color"
                            ringsData={showMumbaiPin ? [{
                                lat: MUMBAI.lat,
                                lng: MUMBAI.lng
                            }] : []}
                            ringColor={() => '#ef4444'}
                            ringMaxRadius={8}
                            ringPropagationSpeed={3}
                            ringRepeatPeriod={900}
                            labelsData={showMumbaiPin ? [{
                                lat: MUMBAI.lat,
                                lng: MUMBAI.lng,
                                text: "Mumbai",
                                color: 'white',
                                size: 1.6
                            }] : []}
                            labelSize={1.6}
                            labelDotRadius={0.6}
                            labelColor={() => '#ffffff'}
                            labelAltitude={0.02}
                        />
                    </div>
                    <div>
                            <p className='grid-headtext'>I work across all timezones</p>
                            <p className='grid-subtext'>I'm based out of Bangalore and spent most of my early years in Mumbai.</p>
                            <Button name="Contact Me" isBeam containerClass='w-full mt-20'/>
                        </div>
                </div>
            </div>

            <div className='xl:col-span-2 xl:row-span-3'>
                <div className='grid-container'>
                    <img src='/assets/grid3.png' alt='grid-3' className='w-full sm:h-[266px] h-fit object-contain' />
                    <div>
                        <p className='grid-headtext'>My passion for coding</p>
                        <p className='grid-subtext'>I love solving problem and building cool things through code. I am a self taught full-stack developer. </p>
                    </div>
                </div>
            </div>

            <div className='xl:col-span-1 xl:row-span-2'>
                <div className='grid-container'>
                    <img src='/assets/grid4.png' alt='grid-4' className='w-full md:h-[126px] sm:h-[276px] h-fit object-contain sm:object-top' />
                    <div className='space-y-2'>
                        <p className='grid-headtext text-center'>Contact Me</p>
                        <div className='copy-container' onClick={() => handleCopy('roshan2salian1997@gmail.com')}>
                            <img src={isCopiedEmail ? 'assets/tick.svg':'assets/copy.svg'} alt='copy'/>
                            <p className='lg:text-base md:text-xl font-medium text-gray_gradient text-white'>roshan2salian1997@gmail.com</p>    
                        </div>
                        <div className='copy-container' onClick={() => handleCopy('9372633515')}>
                            <img src={isCopiedMobile ? 'assets/tick.svg':'assets/copy.svg'} alt='copy'/>
                            <p className='lg:text-base md:text-xl font-medium text-gray_gradient text-white'>9372633515</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     </section>
   )
 }
 
 export default About