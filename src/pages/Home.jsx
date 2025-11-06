import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { FaShieldAlt, FaRobot, FaCheckCircle, FaRocket, FaChartLine, FaUsers } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';

const Home = () => {
    const { openModal } = useModal();

    useEffect(() => {
        // --- Scroll-based Animations ---
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        const elementsToObserve = document.querySelectorAll('.observe-me');
        elementsToObserve.forEach(el => observer.observe(el));

        return () => {
            elementsToObserve.forEach(el => observer.unobserve(el));
        };
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient pt-36 pb-20 bg-dark text-gray-100">
                <div className="container mx-auto px-6 text-center z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <HiSparkles className="text-primary text-xl" />
                            <span className="text-primary font-semibold">AI-Powered Innovation</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-8xl font-extrabold leading-tight mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                            Transforming Recruitment, Learning, and Assessment Through the <span className="gradient-text">Power of AI.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            Empowering organizations with secure, scalable, and intelligent platforms.
                        </p>
                        <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-12 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            AI-driven hiring, secure assessments, and real-world mock interviews.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-14 observe-me fade-in" style={{ transitionDelay: '500ms' }}>
                            <Link to="/products" className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                                <FaRocket className="text-lg" />
                                Explore Our Products
                            </Link>
                            <button onClick={() => openModal('request-demo-modal')} className="bg-transparent text-primary border-2 border-primary px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-primary/20 transition-all duration-300 transform hover:scale-105">
                                Request a Demo
                            </button>
                            <button onClick={() => openModal('partner-with-us-modal')} className="bg-secondary/20 text-secondary border-2 border-secondary px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-secondary/30 transition-all duration-300 transform hover:scale-105">
                                Partner With Us
                            </button>
                        </div>
                        
                        {/* Highlights */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto observe-me fade-in" style={{ transitionDelay: '600ms' }}>
                            <div className="bg-gray-900/15 backdrop-blur-[2px] border border-gray-700/60 rounded-xl p-4 flex items-center gap-3">
                                <FaShieldAlt className="text-primary text-2xl" />
                                <div className="text-left">
                                    <p className="font-semibold text-white">Trusted Technology</p>
                                    <p className="text-sm text-gray-400">Enterprise-grade security</p>
                                </div>
                            </div>
                            <div className="bg-gray-900/15 backdrop-blur-[2px] border border-gray-700/60 rounded-xl p-4 flex items-center gap-3">
                                <FaRobot className="text-accent text-2xl" />
                                <div className="text-left">
                                    <p className="font-semibold text-white">AI-Driven Hiring</p>
                                    <p className="text-sm text-gray-400">Smart automation</p>
                                </div>
                            </div>
                            <div className="bg-gray-900/15 backdrop-blur-[2px] border border-gray-700/60 rounded-xl p-4 flex items-center gap-3">
                                <FaCheckCircle className="text-secondary text-2xl" />
                                <div className="text-left">
                                    <p className="font-semibold text-white">Secure Assessments</p>
                                    <p className="text-sm text-gray-400">100% integrity</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating UI Card Visual */}
                    <div className="relative max-w-5xl mx-auto mt-20" style={{ perspective: '1500px' }}>
                        <div className="w-full h-auto bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-2xl p-2 md:p-4 border border-gray-700 observe-me zoom-in" style={{ transitionDelay: '800ms', transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(-15deg)' }}>
                            <div className="floating">
                                {/* Browser bar */}
                                <div className="flex items-center space-x-1.5 mb-2 md:mb-3 px-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                                {/* Dashboard content */}
                                <div className="w-full h-48 md:h-80 bg-gray-900 rounded-lg p-4 md:p-6 flex space-x-4">
                                    <div className="w-1/4 bg-gray-700 rounded-lg animate-pulse"></div>
                                    <div className="w-3/4 flex flex-col space-y-3">
                                        <div className="w-full h-12 bg-primary/50 rounded-lg animate-pulse"></div>
                                        <div className="w-5/6 h-8 bg-gray-700 rounded-lg animate-pulse"></div>
                                        <div className="w-full h-24 bg-gray-700 rounded-lg animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Xeta Section */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary font-semibold uppercase observe-me fade-in">Why Xeta Solutions</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            The Complete Ecosystem for Modern Talent Management
                        </h2>
                        <p className="text-lg text-gray-300 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            We don't just provide software; we provide an intelligent, integrated ecosystem built on innovation, security, and impact.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaRobot className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">AI-Driven Intelligence</h3>
                            <p className="text-gray-400">Advanced algorithms for accurate screening, scoring, and insights.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-accent transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                                <FaShieldAlt className="text-accent text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Enterprise Security</h3>
                            <p className="text-gray-400">Unmatched integrity with proctored lockdown and monitoring.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-secondary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                                <FaChartLine className="text-secondary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Actionable Analytics</h3>
                            <p className="text-gray-400">Comprehensive insights from application to hire with detailed metrics.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaUsers className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Integrated Workflow</h3>
                            <p className="text-gray-400">Seamless flow from job posting to final selection and onboarding.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 cta-gradient text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 observe-me fade-in">
                        Ready to Transform Your Talent Management?
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Get in touch with our team for a personalized demo and see how our integrated ecosystem can transform your organization.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                        <button onClick={() => openModal('get-started-modal')} className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                            Get Started
                        </button>
                        <button onClick={() => openModal('request-demo-modal')} className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                            Request a Demo
                        </button>
                        <button onClick={() => openModal('partner-with-us-modal')} className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                            Partner With Us
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;