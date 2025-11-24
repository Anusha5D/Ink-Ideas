import React from 'react';
import aboutImg from "../assets/About-blog.avif"

const About = () => {
  return (
    <div className=" min-h-screen pt-28 px-4 md:px-0 mb-7 ">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center">
          <h1 className="md:text-5xl text-4xl font-extrabold mb-4">
            About Ink & Ideas
          </h1>
          <p className="text-lg">
            A creative corner where students express, explore, and share meaningful stories and ideas.
          </p>
        </div>

        {/* Image + Text Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <img
            src={aboutImg}
            alt="Blog Illustration"
            className="w-full h-72 object-cover rounded-2xl shadow-md"
          />
          <div>
            <p className="text-lg mb-4">
              Ink & Ideas is a space built for students who want their voices to be heard.
              Whether you're sharing a personal experience, a tech journey, a creative piece,
              or an opportunity you discovered — this platform belongs to you.
            </p>

            <p className="text-lg mb-4">
              Here, every thought matters. From college life reflections to tutorials, 
              from creative writing to academic insights — Ink & Ideas celebrates 
              everything students have to offer.
            </p>

            <p className="text-lg">
              Thank you for being part of our growing community.  
              Your words shape this space.
            </p>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="mt-16 text-center">
          <blockquote className="text-2xl italic text-gray-500">
            "Every idea begins with a spark—write yours fearlessly."
          </blockquote>
        </div>

      </div>
    </div>
  );
};

export default About;
