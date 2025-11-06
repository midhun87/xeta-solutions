import React, { useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { FaDollarSign, FaBuilding, FaUsers, FaChartLine, FaHandshake, FaRocket, FaCog, FaGraduationCap } from 'react-icons/fa';

const BusinessModel = () => {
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
                    <span className="eyebrow observe-me fade-in">Business Model</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Flexible Licensing, Pricing & Value Services
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Explore flexible licensing, per-hire pricing, and institution-based plans for scalable digital assessment solutions.
                    </p>
                </div>
            </section>

            {/* Revenue Models */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Pricing Models</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Revenue Models
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 p-8 rounded-2xl observe-me zoom-in">
                                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                                    <FaDollarSign className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Subscription Model</h3>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Monthly or annual subscriptions with tiered plans based on features and usage volume.
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-primary mt-1">•</span>
                                        <span>Starter, Professional, Enterprise tiers</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-primary mt-1">•</span>
                                        <span>Unlimited assessments and candidates</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-primary mt-1">•</span>
                                        <span>Priority support included</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div className="bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                                    <FaUsers className="text-secondary text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Per-Hire Model</h3>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Pay-per-successful-hire model ideal for organizations with variable hiring needs.
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-secondary mt-1">•</span>
                                        <span>Cost-effective for seasonal hiring</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-secondary mt-1">•</span>
                                        <span>Only pay when you hire</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-secondary mt-1">•</span>
                                        <span>No upfront commitments</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 p-8 rounded-2xl observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                                    <FaBuilding className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Licensing Model</h3>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Enterprise licensing for large organizations requiring custom deployments and integrations.
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-accent mt-1">•</span>
                                        <span>Custom pricing and terms</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-accent mt-1">•</span>
                                        <span>On-premise or cloud options</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-accent mt-1">•</span>
                                        <span>Dedicated support and training</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Institution & Corporate Pricing */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Pricing Plans</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Institution & Corporate Pricing
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-left">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                        <FaGraduationCap className="text-primary text-3xl" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Institution Plans</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Special pricing for educational institutions, colleges, and universities.
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>Student-based pricing tiers</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>Unlimited assessments per semester</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>Faculty training and support</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                        <span>Integration with existing LMS</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me slide-in-right">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                                        <FaBuilding className="text-secondary text-3xl" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Corporate Plans</h3>
                                </div>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Enterprise solutions for corporations, HR departments, and recruitment agencies.
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                        <span>Volume-based discounts</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                        <span>Custom workflows and integrations</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                        <span>Dedicated account manager</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                        <span>Advanced analytics and reporting</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value-Added Services */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Services</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Value-Added Services
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary transition-all observe-me zoom-in">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaCog className="text-primary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Integration Services</h3>
                                <p className="text-gray-400">Seamless integration with your existing HR systems, ATS, and learning management platforms.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-accent transition-all observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                                    <FaGraduationCap className="text-accent text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Training & Onboarding</h3>
                                <p className="text-gray-400">Comprehensive training programs for your team to maximize platform utilization and ROI.</p>
                            </div>
                            
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-secondary transition-all observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                                    <FaHandshake className="text-secondary text-3xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Support & Maintenance</h3>
                                <p className="text-gray-400">24/7 technical support, regular updates, and proactive maintenance to ensure optimal performance.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scalability & Partnership */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Growth</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Scalability & Partnership Roadmap
                            </h2>
                        </div>
                        
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <FaRocket className="text-primary text-3xl" />
                                        <h3 className="text-2xl font-bold text-white">Scalability</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-4">
                                        Our cloud-based infrastructure is designed to scale seamlessly from small teams to enterprise-level deployments.
                                    </p>
                                    <ul className="space-y-2 text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                            <span>Auto-scaling infrastructure</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                            <span>Multi-tenant architecture</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                            <span>Global deployment capabilities</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <FaHandshake className="text-secondary text-3xl" />
                                        <h3 className="text-2xl font-bold text-white">Partnerships</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-4">
                                        We welcome strategic partnerships with educational institutions, HR tech companies, and recruitment agencies.
                                    </p>
                                    <ul className="space-y-2 text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                            <span>Reseller and referral programs</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                            <span>Technology partnerships</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                                            <span>Co-marketing opportunities</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                                <button 
                                    onClick={() => openModal('partner-with-us-modal')} 
                                    className="bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105"
                                >
                                    Become a Partner
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BusinessModel;

