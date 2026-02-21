import React from 'react';
import Header from './Header';

const Page2 = () => {
  const steps = [
    {
      title: 'Step 1',
      description: 'Select your desired resume template.',
    },
    {
      title: 'Step 2',
      description:
        'Fill in your basic details like name, education, and experience, and let Gemini generate content.',
    },
    {
      title: 'Step 3',
      description:
        'Preview and download your professional, job-ready resume instantly.',
    },
  ];

  return (
    <section id='how-it-works' className="bg-white text-center pb-16 px-4">
      {/* Header with curved bottom */}
      <div className="bg-black w-full md:w-1/2 mx-auto py-6 rounded-b-full mb-12">
        <Header
          text="How It Works"
          className="text-white text-3xl md:text-4xl font-bold underline underline-offset-4"
        />
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
            <p className="text-gray-700 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Page2;
