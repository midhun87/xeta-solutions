// Header.jsx (Fixed)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { openModal } = useModal();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)] border-b border-gray-800' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-3 md:py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center">
                    <img src="https://res.cloudinary.com/dpz44zf0z/image/upload/v1760704788/XETA_SOLUTIONS_LOGO_bcsbwh.png" alt="Xeta Solutions Logo" className="h-8 md:h-10" />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-2 bg-gray-800/30 border border-gray-700/70 rounded-full px-3 py-2 backdrop-blur-md">
                    <Link to="/" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Home</Link>
                    <Link to="/about" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">About</Link>
                    <Link to="/products" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Products</Link>
                    <Link to="/technology" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Technology</Link>
                    <Link to="/case-studies" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Case Studies</Link>
                    <Link to="/blog" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Blog</Link>
                    <Link to="/careers" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Careers</Link>
                    <Link to="/contact" className="text-gray-300 hover:text-primary transition-colors px-3 py-1.5 rounded-full hover:bg-gray-800/60">Contact</Link>
                    <button onClick={() => openModal('request-demo-modal')} className="ml-2 bg-primary text-dark px-5 py-2 rounded-full font-medium shadow-lg hover:bg-accent transition-all hover:scale-105">
                        Book a Demo
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button id="mobile-menu-btn" className="lg:hidden text-gray-300" onClick={toggleMobileMenu}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                </button>
            </div>

            {/* Mobile Menu (Hidden by default) */}
            <div id="mobile-menu" className={`lg:hidden bg-gray-900/95 backdrop-blur-md shadow-xl border-t border-gray-800 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
                <Link to="/" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Home</Link>
                <Link to="/about" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>About</Link>
                <Link to="/products" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Products</Link>
                <Link to="/technology" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Technology</Link>
                <Link to="/business-model" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Business Model</Link>
                <Link to="/case-studies" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Case Studies</Link>
                <Link to="/investors" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Investors</Link>
                <Link to="/blog" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Blog</Link>
                <Link to="/careers" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Careers</Link>
                <Link to="/contact" className="block px-6 py-3 text-gray-300 hover:bg-gray-800" onClick={closeMobileMenu}>Contact</Link>
                <button onClick={() => openModal('request-demo-modal')} className="block w-full text-left px-6 py-4 bg-primary text-dark font-medium hover:bg-accent">
                    Book a Demo
                </button>
            </div>
        </header>
    );
};

export default Header;