import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/Logo.jpeg'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-10 border-t border-border transition-colors duration-300">
      <div className='max-w-7xl mx-auto px-4 md:flex md:justify-between md:items-start'>

        {/* About / Branding */}
        <div className='mb-8 md:mb-0 w-full md:w-1/3'>
          <Link to='/' className='flex gap-3 items-center mb-3'>
            <img src={Logo} alt="Logo" className='invert w-12 h-12'/>
            <h1 className='text-3xl font-bold'>Ink & Ideas</h1>
          </Link>

          <p className='text-sm leading-relaxed'>
            A creative corner for college students to express themselves, share stories, 
            showcase ideas, talk about opportunities, and connect with a community that understands.
          </p>

          <p className='mt-4 text-sm font-semibold'>📍 IGDTUW, Kashmere Gate, Delhi</p>
          <p className='text-sm'>📧 support@campusconnect.com</p>
        </div>

        {/* Quick Links */}
        <div className='mb-8 md:mb-0 w-full md:w-1/5'>
          <h3 className='text-xl font-semibold mb-3'>Explore</h3>
          <ul className='space-y-2 text-sm'>
            <Link to="/"><li className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors">Home</li></Link>
            <Link to="/blogs"><li className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors">Stories</li></Link>
            <Link to="/dashboard/write-blog"><li className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors">Write a Post</li></Link>
            <Link to="/about"><li className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors">About Us</li></Link>
            <li className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors">FAQs</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className='mb-8 md:mb-0 w-full md:w-1/5'>
          <h3 className='text-xl font-semibold mb-3'>Connect With Us</h3>
          <p className='text-sm mb-2'>Join our community online:</p>
          <div className='flex space-x-4 text-2xl'>
            <FaInstagram className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors"/>
            <FaTwitterSquare className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors"/>
            <FaFacebook className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors"/>
            <FaPinterest className="cursor-pointer hover:text-[hsl(var(--accent))] transition-colors"/>
          </div>
        </div>

        {/* Newsletter */}
        <div className='w-full md:w-1/3'>
          <h3 className='text-xl font-semibold mb-3'>Stay Updated</h3>
          <p className='text-sm mb-3'>
            Get the latest student stories, opportunities, and creative highlights delivered to your inbox.
          </p>

          <form className='flex'>
            <input 
              type="email" 
              placeholder='Your email address'
              className="w-full p-2 rounded-l-md bg-muted text-foreground focus:outline-none focus:ring-2 focus:ring-primary"

            />
            <button 
            type="submit"
            className="px-4 rounded-r-md font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
            Join
            </button>

          </form>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className='mt-10 border-t border-gray-700 pt-5 text-center text-xs text-gray-400'>
        <p>&copy; {new Date().getFullYear()} CampusConnect — Created for Students, by Students.</p>
      </div>
    </footer>
  )
}

export default Footer
