import React, { useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { FaRocket, FaUsers, FaLightbulb, FaChartLine, FaGraduationCap, FaCode, FaBriefcase, FaHandshake } from 'react-icons/fa';

const Careers = () => {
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

    const openings = [
        {
            title: 'Senior Full-Stack Developer',
            department: 'Engineering',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaCode
        },
        {
            title: 'AI/ML Engineer',
            department: 'AI Research',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaRocket
        },
        {
            title: 'Product Manager',
            department: 'Product',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaBriefcase
        },
        {
            title: 'Sales Executive',
            department: 'Sales',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaHandshake
        },
        {
            title: 'UI/UX Designer',
            department: 'Design',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaLightbulb
        },
        {
            title: 'DevOps Engineer',
            department: 'Engineering',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            icon: FaCode
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">Join Our Team</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Careers at Xeta Solutions
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Join Xeta Solutions — where innovation meets opportunity. Explore tech, operations, and leadership roles.
                    </p>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Why Xeta</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Why Join Xeta Solutions?
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaRocket className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Innovation First</h3>
                                <p className="text-gray-400">Work on cutting-edge AI technology that's transforming industries.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-accent transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                                    <FaUsers className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Collaborative Culture</h3>
                                <p className="text-gray-400">Join a team that values collaboration, creativity, and diversity.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-secondary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaChartLine className="text-secondary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Growth Opportunities</h3>
                                <p className="text-gray-400">Fast-growing company with ample opportunities for career advancement.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaGraduationCap className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Learning & Development</h3>
                                <p className="text-gray-400">Continuous learning opportunities and skill development programs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Current Openings */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Open Positions</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Current Openings
                            </h2>
                        </div>
                        
                        <div className="space-y-4">
                            {openings.map((opening, index) => (
                                <div 
                                    key={index}
                                    className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary transition-all observe-me slide-in-up cursor-pointer group"
                                    style={{ transitionDelay: `${index * 50}ms` }}
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <opening.icon className="text-primary text-xl" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                                                    {opening.title}
                                                </h3>
                                                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                                                    <span>{opening.department}</span>
                                                    <span>•</span>
                                                    <span>{opening.location}</span>
                                                    <span>•</span>
                                                    <span>{opening.type}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="bg-primary text-dark px-6 py-2 rounded-full font-semibold hover:bg-accent transition-all transform hover:scale-105">
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Culture Highlights */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Culture</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Culture Highlights
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 p-8 rounded-2xl observe-me zoom-in">
                                <h3 className="text-2xl font-bold text-white mb-4">Flexible Work</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Remote-first culture with flexible hours and hybrid work options to support work-life balance.
                                </p>
                            </div>
                            
                            <div className="bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <h3 className="text-2xl font-bold text-white mb-4">Competitive Benefits</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Comprehensive health insurance, stock options, and performance bonuses to reward your contributions.
                                </p>
                            </div>
                            
                            <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <h3 className="text-2xl font-bold text-white mb-4">Impact-Driven</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Work on products that make a real difference in how organizations hire and develop talent.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Internship Opportunities */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <FaGraduationCap className="text-primary text-5xl mx-auto mb-6" />
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Internship Opportunities</h2>
                            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                                We offer internship programs for students and recent graduates looking to gain hands-on experience in AI, software development, and product management.
                            </p>
                            <button 
                                onClick={() => openModal('request-demo-modal')} 
                                className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105"
                            >
                                Apply for Internship
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Careers;

