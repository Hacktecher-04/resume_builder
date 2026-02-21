import React from 'react'
import {
    CheckCircle,
    Zap,
    FileText,
    Upload,
} from "lucide-react";
import Header from './Header';
const Page3 = () => {

    const features = [
        {
            icon: <CheckCircle className="w-6 h-6 text-black" />,
            title: "ATS-Optimized",
            description: "Your resume is formatted to pass applicant tracking systems with ease.",
        },
        {
            icon: <Zap className="w-6 h-6 text-black" />,
            title: "Fast & Smart",
            description: "Generate your resume content with the help of powerful AI instantly.",
        },
        {
            icon: <FileText className="w-6 h-6 text-black" />,
            title: "Custom Templates",
            description: "Choose from modern, clean templates tailored to your industry.",
        },
        {
            icon: <Upload className="w-6 h-6 text-black" />,
            title: "Easy Export",
            description: "Download your resume in PDF or DOCX formats with one click.",
        },
    ];

    return (
        <section className="bg-[#f8f6f5] py-16 px-4 text-center">
            <Header text={"Why Choose Our AI Builder?"} className="mb-12" />
                
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition"
                    >
                        <div className="mb-4">{item.icon}</div>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Page3