import React from 'react'

const Footer = () => {
  return (
    <section className='c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5'>
        <div className='text-white-500 flex gap-2'>
            <p>Terms & Conditions</p>
            <p> | </p>
            <p>Privacy Policy</p>
        </div>

        <div className='flex gap-4'>
            <div className='social-icon'>
                <a href='https://github.com/RoshanSalian' target='_blank' rel='noopener noreferrer'>
                    <img src='/assets/github.svg' alt='github' className='ml-3 w-1/2 h-1/2' />
                </a>
            </div>
            <div className='social-icon'>
                <a href='https://twitter.com/roshanSalian97' target='_blank' rel='noopener noreferrer'>
                    <img src='/assets/twitter.svg' alt='twitter' className='ml-3 w-1/2 h-1/2' />
                </a>
            </div>
            <div className='social-icon'>
                <a href='https://instagram.com/roshan_s97' target='_blank' rel='noopener noreferrer'>
                    <img src='/assets/instagram.svg' alt='instagram' className='ml-3 w-1/2 h-1/2' />
                </a>
            </div>
            <div className='social-icon'>
                <a href='https://www.linkedin.com/in/roshanrameshsalian' target='_blank' rel='noopener noreferrer'>
                    <img src='/assets/linkedin.svg' alt='linkedin' className='ml-3 w-1/2 h-1/2' />
                </a>
            </div>
            <div className='social-icon'>
                <a href='https://www.facebook.com/roshansalian1997' target='_blank' rel='noopener noreferrer'>
                    <img src='/assets/facebook.svg' alt='facebook' className='ml-3 w-1/2 h-1/2' />
                </a>
            </div>
        </div>

        <p className='text-white-500'>©️ {new Date().getFullYear()} Roshan Salian. All rights reserved</p>
    </section>
  )
}

export default Footer