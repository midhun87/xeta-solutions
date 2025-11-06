import React, { useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { FaBook, FaCode, FaClipboardCheck, FaChartLine, FaGraduationCap, FaCertificate } from 'react-icons/fa';

const TestifyLAC = () => {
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
            <section className="relative py-32 bg-gradient-to-br from-purple-900 via-dark to-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <FaGraduationCap className="text-purple-400 text-xl" />
                            <span className="text-purple-400 font-semibold">Learn Assess Code</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Testify LAC
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            Learn Assess Code
                        </p>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            Learn, code, and get certified with AI-driven progress tracking.
                        </p>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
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
                                Tech upskilling requires a comprehensive platform that combines learning, practice, and assessment. Traditional platforms lack integration and personalized tracking.
                            </p>
                            <ul className="space-y-2 text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Fragmented learning resources across multiple platforms</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>No integrated coding practice and assessment</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Lack of progress tracking and personalized learning paths</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/30 p-8 rounded-2xl observe-me slide-in-right">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Testify LAC provides an all-in-one platform for learning, coding practice, and automated assessments.
                            </p>
                            <ul className="space-y-2 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <FaCertificate className="text-purple-400 mt-1 flex-shrink-0" />
                                    <span>Live classes and comprehensive courses</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCertificate className="text-purple-400 mt-1 flex-shrink-0" />
                                    <span>SQL and coding practice with real-time feedback</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCertificate className="text-purple-400 mt-1 flex-shrink-0" />
                                    <span>Automated assessments and progress tracking</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-purple-400 font-semibold uppercase observe-me fade-in">Key Features</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Complete Learning Ecosystem
                        </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaBook className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Live Classes & Courses</h3>
                            <p className="text-gray-400">Interactive live sessions and structured courses for comprehensive learning.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaCode className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">SQL & Coding Practice</h3>
                            <p className="text-gray-400">Hands-on coding exercises with real-time compilation and feedback.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaClipboardCheck className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Automated Assessments</h3>
                            <p className="text-gray-400">Regular assessments to track learning progress and identify areas for improvement.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaChartLine className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Progress Tracking</h3>
                            <p className="text-gray-400">Detailed analytics and insights into learning patterns and achievements.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaGraduationCap className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Certification Programs</h3>
                            <p className="text-gray-400">Earn certificates upon completion of courses and assessments.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaCertificate className="text-purple-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Personalized Learning</h3>
                            <p className="text-gray-400">AI-driven recommendations for personalized learning paths.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-r from-purple-500/20 to-purple-600/20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 observe-me fade-in">
                        Start Your Learning Journey
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Transform your skills with Testify LAC's comprehensive learning platform.
                    </p>
                    <button 
                        onClick={() => openModal('request-demo-modal')} 
                        className="bg-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                        style={{ transitionDelay: '400ms' }}
                    >
                        Request a Demo
                    </button>
                </div>
            </section>
        </>
    );
};

export default TestifyLAC;

