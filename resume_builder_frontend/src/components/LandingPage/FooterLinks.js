import React from 'react';

const FooterLinks = () => {
    return (
        <footer className="bg-black text-white pt-10 pb-6 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
                {/* Column 1 */}
                <div>
                    <h3 className="text-xl font-semibold mb-2">AI Resume Builder</h3>
                    <p className="text-gray-400">
                        Build modern, ATS-friendly resumes in minutes with the power of AI.
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-xl font-semibold mb-2">Quick Links</h3>
                    <ul className="text-gray-400 space-y-1">
                        <li><a href="#features" className="hover:underline">Features</a></li>
                        <li><a href="#templates" className="hover:underline">Templates</a></li>
                        <li><a href="#pricing" className="hover:underline">Pricing</a></li>
                        <li><a href="#contact" className="hover:underline">Contact</a></li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                    <ul className="text-gray-400 space-y-1">
                        <li><a href="https://twitter.com" className="hover:underline">Twitter</a></li>
                        <li><a href="https://linkedin.com" className="hover:underline">LinkedIn</a></li>
                        <li><a href="https://instagram.com" className="hover:underline">Instagram</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="text-center text-sm text-gray-600 mt-10 border-t border-gray-800 pt-4">
                © 2025 AI Resume Builder. All rights reserved.
            </div>
        </footer>
    );
};

export default FooterLinks;
