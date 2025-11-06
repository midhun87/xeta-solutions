import React, { useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { FaChartLine, FaRocket, FaDollarSign, FaUsers, FaGlobe, FaLightbulb, FaFileDownload } from 'react-icons/fa';

const Investors = () => {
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
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">Investment Opportunity</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Invest with Xeta Solutions
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Discover why investors trust Xeta Solutions — a fast-scaling AI-driven recruitment and learning ecosystem.
                    </p>
                </div>
            </section>

            {/* Market Opportunity */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Market</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Market Opportunity & Scalability
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 p-8 rounded-2xl observe-me zoom-in">
                                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                                    <FaDollarSign className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">$50B+ Market</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Global HR tech market growing at 10% CAGR, with AI-powered solutions leading the transformation.
                                </p>
                            </div>
                            
                            <div className="bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                                    <FaGlobe className="text-secondary text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Global Expansion</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Scalable cloud infrastructure enables rapid expansion into new markets and regions.
                                </p>
                            </div>
                            
                            <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                                    <FaUsers className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Growing Demand</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Increasing adoption of AI in recruitment and remote assessment solutions post-pandemic.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Invest */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Value Proposition</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Why Invest in Xeta Solutions?
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                                <div className="flex items-center gap-4 mb-4">
                                    <FaLightbulb className="text-primary text-3xl" />
                                    <h3 className="text-2xl font-bold text-white">Proven Technology</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    Our AI-powered platform is already delivering measurable results for 200+ organizations, with proven ROI and customer satisfaction.
                                </p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right">
                                <div className="flex items-center gap-4 mb-4">
                                    <FaRocket className="text-secondary text-3xl" />
                                    <h3 className="text-2xl font-bold text-white">Rapid Growth</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    Strong revenue growth trajectory with multiple revenue streams including subscriptions, licensing, and per-hire models.
                                </p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left" style={{ transitionDelay: '200ms' }}>
                                <div className="flex items-center gap-4 mb-4">
                                    <FaChartLine className="text-accent text-3xl" />
                                    <h3 className="text-2xl font-bold text-white">Scalable Business Model</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    Cloud-based SaaS model with high margins, recurring revenue, and low customer acquisition costs.
                                </p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right" style={{ transitionDelay: '200ms' }}>
                                <div className="flex items-center gap-4 mb-4">
                                    <FaUsers className="text-primary text-3xl" />
                                    <h3 className="text-2xl font-bold text-white">Experienced Team</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    Led by industry veterans with deep expertise in AI, recruitment, and enterprise software development.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Investment Pitch Summary */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/30 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <div className="text-center mb-8">
                                <span className="text-primary font-semibold uppercase">Investment Summary</span>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">
                                    Short Investor Pitch Summary
                                </h2>
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-8 mb-8">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">Traction & Metrics</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary mt-1">•</span>
                                            <span>200+ organizations using our platform</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary mt-1">•</span>
                                            <span>50,000+ candidates assessed</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary mt-1">•</span>
                                            <span>4.9/5 average client satisfaction</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary mt-1">•</span>
                                            <span>Strong revenue growth and retention</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">Use of Funds</h3>
                                    <ul className="space-y-2 text-gray-300">
                                        <li className="flex items-start gap-2">
                                            <span className="text-secondary mt-1">•</span>
                                            <span>Product development and AI enhancement</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-secondary mt-1">•</span>
                                            <span>Sales and marketing expansion</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-secondary mt-1">•</span>
                                            <span>International market entry</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-secondary mt-1">•</span>
                                            <span>Strategic partnerships and integrations</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8 border-t border-gray-700">
                                <button 
                                    onClick={() => openModal('request-demo-modal')} 
                                    className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                                >
                                    <FaFileDownload />
                                    Request Investor Deck
                                </button>
                                <button 
                                    onClick={() => openModal('request-demo-modal')} 
                                    className="bg-transparent text-primary border-2 border-primary px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-primary/20 transition-all duration-300 transform hover:scale-105"
                                >
                                    Schedule a Call
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Investors;

