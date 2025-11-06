import React, { useEffect } from 'react';
import { FaLightbulb, FaEye, FaBullseye, FaShieldAlt, FaRocket, FaUsers, FaCode, FaChartLine, FaAward, FaHandshake } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';

const About = () => {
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
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">About Xeta Solutions</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Innovating Talent & Technology for Tomorrow
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Learn how Xeta Solutions is redefining the hiring and assessment ecosystem through secure, scalable, and intelligent AI solutions.
                    </p>
                </div>
            </section>

            {/* Who We Are */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12 observe-me fade-in">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Who We Are</h2>
                        </div>
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                Xeta Solutions is a dynamic software company focused on building a secure, scalable, and intelligent ecosystem for recruitment, assessment, and learning. We deliver automation, integrity, and actionable insights to drive your success.
                            </p>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Our mission is to transform how organizations hire, assess, and develop talent through cutting-edge AI technology, ensuring every decision is data-driven, secure, and impactful.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl p-8 observe-me slide-in-left">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                                    <FaEye className="text-primary text-3xl" />
                                </div>
                                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
                            </div>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                To become the global leader in AI-powered talent management, revolutionizing how organizations discover, assess, and nurture talent through intelligent, secure, and scalable solutions.
                            </p>
                        </div>
                        
                        <div className="bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/30 rounded-2xl p-8 observe-me slide-in-right">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center">
                                    <FaBullseye className="text-secondary text-3xl" />
                                </div>
                                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                            </div>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                To empower organizations with AI-driven platforms that automate recruitment, secure assessments, and enhance learning outcomes—delivering measurable impact and transforming the future of work.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary font-semibold uppercase observe-me fade-in">Our Foundation</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Core Values
                        </h2>
                        <p className="text-lg text-gray-300 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            Four pillars that guide everything we do
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <FaLightbulb className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Innovation</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Constantly pushing boundaries with cutting-edge AI technology and creative solutions that solve real-world problems.
                            </p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-accent transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                                <FaShieldAlt className="text-accent text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Integrity</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Building trust through transparency, security, and ethical AI practices that protect user data and ensure fairness.
                            </p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-secondary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                                <FaChartLine className="text-secondary text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Impact</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Delivering measurable outcomes that transform organizations, improve hiring efficiency, and empower talent development.
                            </p>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <FaRocket className="text-primary text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Intelligence</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Leveraging AI and data analytics to provide actionable insights that drive smarter decisions and better outcomes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Xeta */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary font-semibold uppercase observe-me fade-in">What Sets Us Apart</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                            Why Choose Xeta Solutions?
                        </h2>
                        <p className="text-lg text-gray-300 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                            We don't just provide software; we provide an intelligent, integrated ecosystem.
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                            <div className="flex items-start gap-4 mb-4">
                                <FaCode className="text-primary text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Complete Ecosystem</h3>
                                    <p className="text-gray-400">
                                        From job posting to final interview, our integrated platform covers the entire talent lifecycle in one seamless workflow.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right">
                            <div className="flex items-start gap-4 mb-4">
                                <FaShieldAlt className="text-accent text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Unmatched Security</h3>
                                    <p className="text-gray-400">
                                        AI proctoring with lockdown environments ensures 100% test integrity, protecting your assessments from fraud.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left" style={{ transitionDelay: '200ms' }}>
                            <div className="flex items-start gap-4 mb-4">
                                <FaChartLine className="text-secondary text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Data-Driven Insights</h3>
                                    <p className="text-gray-400">
                                        Comprehensive analytics and reporting provide actionable insights to optimize your hiring and learning processes.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right" style={{ transitionDelay: '200ms' }}>
                            <div className="flex items-start gap-4 mb-4">
                                <FaUsers className="text-primary text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Expert Support</h3>
                                    <p className="text-gray-400">
                                        Dedicated support team and industry experts help you maximize the value of our platform.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left" style={{ transitionDelay: '300ms' }}>
                            <div className="flex items-start gap-4 mb-4">
                                <FaAward className="text-accent text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Proven Results</h3>
                                    <p className="text-gray-400">
                                        Trusted by institutions and corporations, delivering measurable improvements in hiring efficiency and outcomes.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right" style={{ transitionDelay: '300ms' }}>
                            <div className="flex items-start gap-4 mb-4">
                                <FaHandshake className="text-secondary text-2xl mt-1" />
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Scalable Solutions</h3>
                                    <p className="text-gray-400">
                                        Built to scale from startups to enterprises, accommodating growth without compromising performance.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founding Story & Team */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12 observe-me fade-in">
                            <span className="text-primary font-semibold uppercase">Our Journey</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">Founding Story</h2>
                        </div>
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                Xeta Solutions was born from a vision to bridge the gap between talent and opportunity. Recognizing the challenges organizations face in hiring, assessing, and developing talent, we set out to create a comprehensive ecosystem that leverages the power of AI.
                            </p>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                Our founding team, comprised of industry veterans and technology innovators, combined their expertise in recruitment, software development, and AI to build platforms that are not just functional, but transformative.
                            </p>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Today, Xeta Solutions stands as a testament to innovation, serving institutions and corporations with secure, scalable, and intelligent solutions that drive measurable impact.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
