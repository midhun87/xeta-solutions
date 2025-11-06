import React, { useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { FaTrophy, FaUsers, FaQrcode, FaChartBar, FaGamepad, FaAward } from 'react-icons/fa';

const QuizCom = () => {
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
            <section className="relative py-32 bg-gradient-to-br from-teal-900 via-dark to-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <FaGamepad className="text-teal-400 text-xl" />
                            <span className="text-teal-400 font-semibold">Live Quiz Platform</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            QuizCom
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            Live Quiz & Gamified Learning
                        </p>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            Conduct interactive quizzes and live leaderboards for institutions.
                        </p>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-teal-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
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
                                Traditional quizzes lack engagement and real-time interaction. Students lose interest, and educators struggle to maintain participation.
                            </p>
                            <ul className="space-y-2 text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Low student engagement in traditional assessments</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>No real-time feedback or competitive elements</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Difficulty in organizing and managing live quizzes</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-gradient-to-br from-teal-500/10 to-transparent border border-teal-500/30 p-8 rounded-2xl observe-me slide-in-right">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                QuizCom transforms learning into an engaging, competitive experience with live quizzes and real-time leaderboards.
                            </p>
                            <ul className="space-y-2 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <FaAward className="text-teal-400 mt-1 flex-shrink-0" />
                                    <span>Real-time leaderboards drive competition and engagement</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaAward className="text-teal-400 mt-1 flex-shrink-0" />
                                    <span>Simple join-by-code model for easy participation</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaAward className="text-teal-400 mt-1 flex-shrink-0" />
                                    <span>Perfect for classrooms and corporate events</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-teal-400 font-semibold uppercase observe-me fade-in">Key Features</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Interactive & Engaging
                        </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaTrophy className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Real-time Leaderboards</h3>
                            <p className="text-gray-400">Live rankings that update instantly, creating excitement and competition.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaQrcode className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Join-by-Code Model</h3>
                            <p className="text-gray-400">Simple participation with unique quiz codes—no complex registration needed.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaUsers className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Classroom Engagement</h3>
                            <p className="text-gray-400">Boost participation and learning outcomes through gamified experiences.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaChartBar className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Corporate Competitions</h3>
                            <p className="text-gray-400">Organize team-based competitions for training and skill assessment.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaGamepad className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Gamified Experience</h3>
                            <p className="text-gray-400">Points, badges, and rewards make learning fun and motivating.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-teal-500 transition-all observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                            <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaAward className="text-teal-400 text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Instant Results</h3>
                            <p className="text-gray-400">Immediate feedback and performance analytics after each quiz.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-r from-teal-500/20 to-teal-600/20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 observe-me fade-in">
                        Make Learning Fun & Competitive
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Engage your audience with QuizCom's interactive quiz platform.
                    </p>
                    <button 
                        onClick={() => openModal('request-demo-modal')} 
                        className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-teal-700 transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                        style={{ transitionDelay: '400ms' }}
                    >
                        Request a Demo
                    </button>
                </div>
            </section>
        </>
    );
};

export default QuizCom;

