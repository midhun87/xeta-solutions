import React, { useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { FaUserTie, FaComments, FaChartLine, FaAward, FaUsers, FaStar } from 'react-icons/fa';

const XetaMockInterviews = () => {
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
            <section className="relative py-32 bg-gradient-to-br from-pink-900 via-dark to-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <FaUserTie className="text-pink-400 text-xl" />
                            <span className="text-pink-400 font-semibold">Mock Interview Platform</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Xeta Mock Interviews
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            Real-World Interview Simulations
                        </p>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            Experience industry-level interviews conducted by professionals from top MNCs.
                        </p>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-pink-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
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
                                Students and job seekers lack real-world interview experience. Without proper practice, they struggle in actual interviews, missing opportunities.
                            </p>
                            <ul className="space-y-2 text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>No access to industry professionals for practice</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Lack of structured interview feedback</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Difficulty in understanding real interview expectations</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/30 p-8 rounded-2xl observe-me slide-in-right">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Xeta Mock Interviews provides real interview simulations with industry experts, offering structured feedback and personalized improvement plans.
                            </p>
                            <ul className="space-y-2 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <FaStar className="text-pink-400 mt-1 flex-shrink-0" />
                                    <span>Structured process flow matching real interviews</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaStar className="text-pink-400 mt-1 flex-shrink-0" />
                                    <span>Industry expert panels from top MNCs</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaStar className="text-pink-400 mt-1 flex-shrink-0" />
                                    <span>Personalized feedback to boost employability</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-pink-400 font-semibold uppercase observe-me fade-in">Key Features</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Industry-Driven Experience
                        </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaUserTie className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Structured Process Flow</h3>
                            <p className="text-gray-400">Complete interview simulation from introduction to technical rounds, matching real-world scenarios.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaUsers className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Industry Expert Panels</h3>
                            <p className="text-gray-400">Get interviewed by professionals from top-tier companies like Google, Microsoft, Amazon, and more.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaComments className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Personalized Feedback</h3>
                            <p className="text-gray-400">Detailed, constructive feedback on communication, technical skills, and interview performance.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaChartLine className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Boost Employability</h3>
                            <p className="text-gray-400">Build confidence and improve your chances of success in placement season.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaAward className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Skill Evaluation</h3>
                            <p className="text-gray-400">Identify strengths and weaknesses in a real-world setting to improve your interview skills.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition-all observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaStar className="text-pink-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Career Growth</h3>
                            <p className="text-gray-400">Experience real interviews before the real job, preparing you for success.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-r from-pink-500/20 to-pink-600/20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 observe-me fade-in">
                        Experience Real Interviews Before the Real Job
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Prepare for success with Xeta Mock Interviews.
                    </p>
                    <button 
                        onClick={() => openModal('request-demo-modal')} 
                        className="bg-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-pink-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                        style={{ transitionDelay: '400ms' }}
                    >
                        Request a Demo
                    </button>
                </div>
            </section>
        </>
    );
};

export default XetaMockInterviews;

