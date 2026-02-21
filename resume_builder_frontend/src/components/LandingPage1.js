import React from 'react';
import Nav from './Nav';
import HeroBtn from './LandingPage/HeroBtn';
import Link from 'next/link';
const LandingPage1 = () => {
  return (
    <div className="min-h-screen w-full bg-black">
      <Nav />

      <div className="flex flex-col-reverse md:flex-row items-center justify-between px-4 md:px-12 py-12 gap-10">
        {/* Left Content */}
        <div className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center gap-4">
          <h1 className="text-[32px] md:text-6xl font-bold text-white leading-tight">
            Build a Job-Winning <br className="hidden md:block" /> Resume in Minutes
          </h1>
          <h2 className="text-3xl md:text-5xl text-white font-medium">
            Smart. Fast. Effortless.
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-md mx-auto md:mx-0">
            Craft your perfect resume with AI — tailored to your dream job in just a few clicks.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-4">
            <Link href="/auth/register">
              <HeroBtn text="Get Started" className="bg-white text-black" />
            </Link>
            <a href='#how-it-works'>
               <HeroBtn text="Learn More" className="bg-gray-700 text-white" />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <img
            src="./HeroImg.png"
            alt="Landing Page Illustration"
            className="w-[90%] max-w-md md:max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage1;
