import Link from 'next/link';
import React from 'react';

const CTASection = () => {
    return (
        <div className="text-center py-12 px-4 bg-black text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Land Your Dream Job?
            </h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
                Sign up today and create your professional resume with the power of AI.
            </p>
            <Link href="/auth/register" className='cursor-pointer'>
            <button className="bg-white text-black cursor-pointer font-semibold py-2 px-6 rounded hover:bg-gray-200 transition">
                Get Started Now
            </button>
            </Link>
            
        </div>
    );
};

export default CTASection;
