import React, { useEffect } from 'react';
import { useModal } from '../../context/ModalContext';
import { FaRobot, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const HireWithUS = () => {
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
            {/* Hero Section */}
            <section className="relative py-32 bg-gradient-to-br from-blue-900 via-dark to-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6 observe-me fade-in">
                            <FaRobot className="text-primary text-xl" />
                            <span className="text-primary font-semibold">AI Hiring Platform</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            HireWithUS
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            End-to-End AI-Powered Hiring Platform
                        </p>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                            Automate recruitment with AI-powered job posting, resume screening, and interview scheduling.
                        </p>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105 observe-me fade-in"
                            style={{ transitionDelay: '500ms' }}
                        >
                            Request a Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Problem & Solution */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                            <h2 className="text-3xl font-bold text-white mb-4">The Problem</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Traditional hiring processes are time-consuming, manual, and prone to bias. Recruiters spend countless hours screening resumes, scheduling interviews, and managing candidate pipelines.
                            </p>
                            <ul className="space-y-2 text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Manual resume screening is slow and inconsistent</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Interview scheduling causes coordination nightmares</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">×</span>
                                    <span>Lack of data-driven insights for hiring decisions</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 p-8 rounded-2xl observe-me slide-in-right">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                HireWithUS leverages AI to automate and optimize every step of the hiring process, from job posting to candidate selection.
                            </p>
                            <ul className="space-y-2 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                    <span>AI-powered resume scoring and shortlisting</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                    <span>Automated interview scheduling and reminders</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                    <span>Comprehensive analytics and reporting</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary font-semibold uppercase observe-me fade-in">Key Features</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Everything You Need for Smart Hiring
                        </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaRobot className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">AI Application Screening</h3>
                            <p className="text-gray-400">Automatically score and rank resumes based on job requirements using advanced AI algorithms.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaFileAlt className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Automated Shortlisting</h3>
                            <p className="text-gray-400">Intelligently filter candidates based on skills, experience, and qualifications.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaCalendarAlt className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Interview Scheduling</h3>
                            <p className="text-gray-400">Automated scheduling with calendar integration and reminder notifications.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaChartBar className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Analytics & Reporting</h3>
                            <p className="text-gray-400">Comprehensive insights into hiring metrics, candidate pipeline, and performance.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaCheckCircle className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Document Verification</h3>
                            <p className="text-gray-400">AI-powered verification of certificates, degrees, and credentials.</p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <FaRobot className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Targeted Job Posting</h3>
                            <p className="text-gray-400">Post jobs to specific colleges or open applications with targeted distribution.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Workflow */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary font-semibold uppercase observe-me fade-in">How It Works</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Simple 4-Step Process
                        </h2>
                    </div>
                    
                    <div className="max-w-5xl mx-auto">
                        <div className="grid md:grid-cols-4 gap-8">
                            {[
                                { step: '1', title: 'Post Job', desc: 'Create and post job openings with requirements' },
                                { step: '2', title: 'AI Screening', desc: 'Automated resume scoring and shortlisting' },
                                { step: '3', title: 'Schedule Interview', desc: 'Auto-schedule interviews with candidates' },
                                { step: '4', title: 'Make Decision', desc: 'Review analytics and select the best fit' }
                            ].map((item, index) => (
                                <div key={index} className="text-center observe-me zoom-in" style={{ transitionDelay: `${index * 100}ms` }}>
                                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary">
                                        <span className="text-primary text-2xl font-bold">{item.step}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-r from-primary/20 to-secondary/20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 observe-me fade-in">
                        Ready to Transform Your Hiring Process?
                    </h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                        Get started with HireWithUS and experience the power of AI-driven recruitment.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                        <button 
                            onClick={() => openModal('request-demo-modal')} 
                            className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105"
                        >
                            Request a Demo
                        </button>
                        <button 
                            onClick={() => openModal('get-started-modal')} 
                            className="bg-transparent text-primary border-2 border-primary px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-primary/20 transition-all duration-300 transform hover:scale-105"
                        >
                            Start Now
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HireWithUS;

