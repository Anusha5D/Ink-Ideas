import React from 'react'
import heroImg from "../assets/blog2.png"
import { Button } from './ui/button'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='px-4 md:px-0'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center h-[600px] my-10 md:my-0'>
        
        {/* text section */}
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Your Space to Share, Create & Inspire
          </h1>

          <p className="text-lg md:text-xl opacity-80 mb-6">
            A creative and open space for college students to share stories, ideas, 
            experiences, achievements, tech insights, creative work, or even just 
            what’s on their mind.
          </p>

          <div className="flex space-x-4">
            <Link to={"/dashboard/write-blog"}>
              <Button className="text-lg">Start Writing</Button>
            </Link>

            <Link to={"/blogs"}>
              <Button
                variant="outline"
                className="px-6 py-3 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Explore Stories
              </Button>
            </Link>

          </div>
        </div>

        {/* image section */}
        <div className='flex items-center justify-center'>
          <img 
            src={heroImg} 
            alt="Student Creative Corner" 
            className='md:h-[550px] md:w-[550px]'
          />
        </div>

      </div>
    </div>
  )
}

export default Hero
