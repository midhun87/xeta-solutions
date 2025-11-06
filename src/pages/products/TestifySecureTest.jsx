import React, { useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { FaShieldAlt, FaLock, FaEye, FaVideo, FaFileAlt, FaCheckCircle } from 'react-icons/fa';

const TestifySecureTest = () => {
    const { openModal } = useModal();

    useEffect(() => {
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
            <section className="relative py-32 bg-gradient-to-br from-red-900 via-dark to-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <FaShieldAlt className="text-red-500 text-xl" />
                            <span className="text-red-400 font-semibold">Secure Assessment Platform</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Testify Secure Test
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            AI-Proctored Assessment Platform
                        </p>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            Conduct secure assessments using AI monitoring and lockdown environments.
                        </p>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                            style={{ transitionDelay: '500ms' }}
                        >
                            Request a Demo
                        </button>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                            <h2 className="text-3xl font-bold text-white mb-4">The Problem</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Online assessments face significant security challenges. Cheating, unauthorized access, and lack of proctoring undermine test integrity.
                            </p>
                            <ul className="space-y-2 text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>No way to prevent cheating during online tests</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Candidates can access unauthorized resources</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Lack of real-time monitoring and evidence</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/30 p-8 rounded-2xl observe-me slide-in-right">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Testify Secure Test provides a lockdown environment with AI proctoring to ensure 100% test integrity.
                            </p>
                            <ul className="space-y-2 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                                    <span>Complete lockdown environment prevents unauthorized access</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                                    <span>AI-powered behavior monitoring and proctoring</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                                    <span>Evidence capture for suspicious activities</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-red-400 font-semibold uppercase observe-me fade-in">Key Features</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Enterprise-Grade Security
                        </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaLock className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Lockdown Environment</h3>
                            <p className="text-gray-400">Blocks all external applications, browser tabs, and system functions during the test.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaEye className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">AI Proctoring</h3>
                            <p className="text-gray-400">Real-time monitoring of candidate behavior, eye movements, and screen activity.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaVideo className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Behavior Monitoring</h3>
                            <p className="text-gray-400">Tracks suspicious patterns like multiple faces, background noise, and unusual movements.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaFileAlt className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Evidence Capture</h3>
                            <p className="text-gray-400">Automatically records screenshots and video clips of suspicious activities for review.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaShieldAlt className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Browser Lock</h3>
                            <p className="text-gray-400">Prevents switching tabs, copying text, or accessing other applications during the test.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaCheckCircle className="text-red-500 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Compliance Ready</h3>
                            <p className="text-gray-400">Meets industry standards for secure online assessments and certifications.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-r from-red-500/20 to-red-600/20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 observe-me fade-in">
                        Secure Your Assessments Today
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Ensure 100% test integrity with Testify Secure Test.
                    </p>
                    <button 
                        onClick={() => openModal('request-demo-modal')} 
                        className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                        style={{ transitionDelay: '400ms' }}
                    >
                        Request a Demo
                    </button>
                </div>
            </section>
        </>
    );
};

export default TestifySecureTest;

