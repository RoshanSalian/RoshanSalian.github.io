import React, { useEffect } from 'react'
import Globe from 'react-globe.gl'
import Button from '../components/Button'
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js'

 
 const About = () => {
    const [isCopiedMobile, setIsCopiedMobile] = React.useState(false)
    const [isCopiedEmail, setIsCopiedEmail] = React.useState(false)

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
                    <div className='rounded-3xl w-full sm:h-[326px] h-fit flex justify-center item-center'>
                        <Globe
                            height={326}
                            width={326}
                            backgroundColor='rgba(0,0,0,0)'
                            backgroundImageOpacity={0.5}
                            showAtmosphere
                            showGraticules
                            globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
                            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                            labelsData={[{
                                lat: 19, 
                                lng: 72,
                                text: "I'm here",
                                color: 'white',
                                size: 50
                            }]}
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