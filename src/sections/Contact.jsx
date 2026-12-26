import React from 'react'
import { useRef } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
    const formRef = useRef()
    const [loading, setLoading] = React.useState(false)
    const [form, setForm] = React.useState({
        name: '',
        email: '',
        message: ''
    })

    const handleChange = ({target: {name, value}}) => {
        setForm({...form, [name]: value})
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // sending logic comes here from emailjs

        setForm({})
    }
  return (
    <section className='c-space my-200'>
        <div className='relative min-h-screen flex items-center justify-center flex-col'>
            
            <img src='/assets/terminal.png' alt='terminal' className='absolute inset-0 min-h-screen ' />
            <div className='contact-container'>
                <h3 className='head-text pt-16'>Let's Connect </h3>
                <p className='text-white-600 text-lg mt-3'> Write something</p>
                <form ref={formRef} onSubmit={handleSubmit} className='mt-12 flex flex-col space-y-7'>
                    <label className='space-y-3'>
                        <span className='field-label'>Full name</span>
                        <input type='text' name='name' value={form.name} onChange={handleChange} required className='field-input' placeholder='Pranav Salian' />
                    </label>

                    <label className='space-y-3'>
                        <span className='field-label'>Email</span>
                        <input type='text' name='email' value={form.email} onChange={handleChange} required className='field-input' placeholder='salianpranav2005@gmail.com' />
                    </label>

                    <label className='space-y-3'>
                        <span className='field-label'>Your message</span>
                        <textarea type='text' name='message' value={form.message} onChange={handleChange} required rows={5} className='field-input' placeholder='Hi ...' />
                    </label>

                    <button className='field-btn' type='submit' disabled={loading}>
                        {loading ? 'Sending...' : 'Send'}
                        <img src='/assets/arrow-up.png' alt='arrow-up' className='field-btn_arrow' />
                    </button>
                </form>
            </div>
        </div>   
    </section >
  )
}

export default Contact