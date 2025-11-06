import React, { useEffect } from 'react';
import { FaCloud, FaLock, FaShieldAlt, FaServer, FaDatabase, FaCheckCircle, FaRobot, FaEye, FaCode } from 'react-icons/fa';

const Technology = () => {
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
                    <span className="eyebrow observe-me fade-in">Technology & Security</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Enterprise-Grade Infrastructure
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Xeta Solutions ensures enterprise-grade security with encryption, AI proctoring, and cloud reliability.
                    </p>
                </div>
            </section>

            {/* Cloud Architecture */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Infrastructure</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Cloud Architecture
                            </h2>
                        </div>
                        
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary">
                                        <FaCloud className="text-primary text-4xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Scalable Cloud</h3>
                                    <p className="text-gray-400">Built on AWS and Azure for unlimited scalability and 99.9% uptime.</p>
                                </div>
                                
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-accent">
                                        <FaServer className="text-accent text-4xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Global CDN</h3>
                                    <p className="text-gray-400">Content delivery network ensures fast access from anywhere in the world.</p>
                                </div>
                                
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-secondary">
                                        <FaDatabase className="text-secondary text-4xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Data Redundancy</h3>
                                    <p className="text-gray-400">Automated backups and multi-region replication for data safety.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Encryption & Data Security */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Security</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Encryption & Data Protection
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                    <FaLock className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">End-to-End Encryption</h3>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    All data in transit and at rest is encrypted using AES-256 encryption, ensuring maximum security for sensitive information.
                                </p>
                                <ul className="space-y-2 text-gray-300">
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>TLS 1.3 for secure data transmission</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>AES-256 encryption for stored data</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>Secure key management system</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right">
                                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                                    <FaShieldAlt className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Data Privacy & Compliance</h3>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    We adhere to international data protection standards and are committed to maintaining the highest levels of privacy.
                                </p>
                                <ul className="space-y-2 text-gray-300">
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-accent mt-1 flex-shrink-0" />
                                        <span>GDPR compliant data handling</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-accent mt-1 flex-shrink-0" />
                                        <span>ISO 27001 security standards</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-accent mt-1 flex-shrink-0" />
                                        <span>Regular security audits and assessments</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Proctoring & Monitoring */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">AI Technology</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                AI Proctoring & Monitoring
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaRobot className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Behavior Analysis</h3>
                                <p className="text-gray-400">AI algorithms analyze candidate behavior patterns, eye movements, and screen activity in real-time.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-accent transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                                    <FaEye className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Real-Time Monitoring</h3>
                                <p className="text-gray-400">Continuous monitoring during assessments with instant alerts for suspicious activities.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-secondary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaCode className="text-secondary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Lockdown Technology</h3>
                                <p className="text-gray-400">Advanced browser lockdown prevents unauthorized access and ensures test integrity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Technology</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Tech Stack Overview
                            </h2>
                        </div>
                        
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Frontend</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>React.js - Modern UI framework</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>Tailwind CSS - Utility-first styling</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>TypeScript - Type-safe development</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Backend & Infrastructure</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-accent" />
                                            <span>Node.js - Scalable server runtime</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-accent" />
                                            <span>AWS/Azure - Cloud infrastructure</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-accent" />
                                            <span>MongoDB/PostgreSQL - Database systems</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">AI & Machine Learning</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-secondary" />
                                            <span>TensorFlow/PyTorch - ML frameworks</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-secondary" />
                                            <span>Computer Vision - Proctoring algorithms</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-secondary" />
                                            <span>NLP - Resume analysis and screening</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Security & Compliance</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>AES-256 Encryption</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>OAuth 2.0 Authentication</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <FaCheckCircle className="text-primary" />
                                            <span>GDPR & ISO 27001 Compliant</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Technology;

