import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { FaLinkedin, FaTwitter, FaInstagram, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const { openModal } = useModal();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentYear(new Date().getFullYear());
        }, 1000 * 60 * 60);
        return () => clearInterval(interval);
    }, []);

    return (
        <footer className="bg-gray-900/50 backdrop-blur-md text-gray-400 pt-16 border-t border-gray-700">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-4">
                        <Link to="/" className="flex items-center">
                            <img src="https://res.cloudinary.com/dpz44zf0z/image/upload/v1760704788/XETA_SOLUTIONS_LOGO_bcsbwh.png" alt="Xeta Solutions Logo" className="h-9 md:h-10" />
                        </Link>
                        <p className="mt-4 text-gray-500 max-w-sm">
                            Innovating Talent & Technology. AI-driven platforms for hiring, assessments, and learning.
                        </p>
                        <div className="flex gap-3 mt-6">
                            <a href="https://www.linkedin.com/company/109604953/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-gray-800/60 border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors" aria-label="LinkedIn">
                                <FaLinkedin className="text-gray-300" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-lg bg-gray-800/60 border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors" aria-label="Twitter">
                                <FaTwitter className="text-gray-300" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-lg bg-gray-800/60 border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors" aria-label="Instagram">
                                <FaInstagram className="text-gray-300" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-4">Products</h4>
                        <ul className="space-y-3">
                            <li><Link to="/products/hirewithus" className="hover:text-primary transition-colors">HireWithUS</Link></li>
                            <li><Link to="/products/testify-secure-test" className="hover:text-primary transition-colors">Testify – Secure Test</Link></li>
                            <li><Link to="/products/testify-lac" className="hover:text-primary transition-colors">Testify – LAC</Link></li>
                            <li><Link to="/products/quizcom" className="hover:text-primary transition-colors">QuizCom</Link></li>
                            <li><Link to="/products/xeta-mock-interviews" className="hover:text-primary transition-colors">Xeta Mock Interviews</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
                            <li><Link to="/investors" className="hover:text-primary transition-colors">Investors</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact & CTA */}
                    <div className="lg:col-span-4">
                        <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
                        <ul className="space-y-3 mb-6">
                            <li><a href="mailto:info@xetasolutions.in" className="hover:text-primary transition-colors">info@xetasolutions.in</a></li>
                            <li><a href="mailto:sales@xetasolutions.in" className="hover:text-primary transition-colors">sales@xetasolutions.in</a></li>
                            <li><a href="tel:+919010408899" className="hover:text-accent transition-colors">+91 9010408899</a></li>
                        </ul>
                        <button onClick={() => openModal('request-demo-modal')} className="inline-flex items-center gap-2 bg-primary text-dark px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-accent transition-all hover:scale-105">
                            Request a Demo <FaArrowRight />
                        </button>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500">&copy; {currentYear} Xeta Solutions. All rights reserved.</p>
                    <div className="text-sm text-gray-500 flex items-center gap-4">
                        <Link to="/technology" className="hover:text-primary">Security</Link>
                        <span>|</span>
                        <a href="#" className="hover:text-primary">Privacy</a>
                        <span>|</span>
                        <a href="#" className="hover:text-primary">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;