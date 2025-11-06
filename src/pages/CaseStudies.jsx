import React, { useEffect } from 'react';
import { FaChartLine, FaUsers, FaClock, FaCheckCircle, FaQuoteLeft, FaStar } from 'react-icons/fa';

const CaseStudies = () => {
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

    const caseStudies = [
        {
            title: 'Tech University - Campus Recruitment Transformation',
            company: 'Leading Engineering University',
            challenge: 'Manual resume screening was taking 2-3 weeks per recruitment cycle',
            solution: 'Implemented HireWithUS for automated screening and Testify for secure assessments',
            results: [
                { metric: 'Time Reduction', value: '75%', icon: FaClock },
                { metric: 'Hiring Efficiency', value: '3x', icon: FaChartLine },
                { metric: 'Candidates Assessed', value: '5000+', icon: FaUsers }
            ],
            testimonial: {
                quote: 'Xeta Solutions transformed our entire recruitment process. What used to take weeks now takes days, and we\'re seeing better candidate quality.',
                author: 'Dr. Sarah Johnson',
                role: 'Head of Placements'
            }
        },
        {
            title: 'Global IT Services - Secure Assessment Implementation',
            company: 'Fortune 500 IT Company',
            challenge: 'Need for secure, scalable assessment platform for technical hiring',
            solution: 'Deployed Testify Secure Test with AI proctoring for all technical assessments',
            results: [
                { metric: 'Test Integrity', value: '100%', icon: FaCheckCircle },
                { metric: 'Fraud Prevention', value: '98%', icon: FaCheckCircle },
                { metric: 'Candidate Satisfaction', value: '4.8/5', icon: FaStar }
            ],
            testimonial: {
                quote: 'The AI proctoring and lockdown environment have completely eliminated cheating concerns. Highly recommended!',
                author: 'Michael Chen',
                role: 'VP of Talent Acquisition'
            }
        },
        {
            title: 'Educational Institution - Learning Platform Integration',
            company: 'Regional College Network',
            challenge: 'Fragmented learning and assessment tools across multiple platforms',
            solution: 'Adopted Testify LAC for unified learning, coding practice, and assessments',
            results: [
                { metric: 'Student Engagement', value: '85%', icon: FaUsers },
                { metric: 'Course Completion', value: '70%', icon: FaCheckCircle },
                { metric: 'Platform Consolidation', value: '3→1', icon: FaChartLine }
            ],
            testimonial: {
                quote: 'Testify LAC has revolutionized how we teach and assess. Students love the integrated approach.',
                author: 'Prof. Robert Williams',
                role: 'Dean of Computer Science'
            }
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">Success Stories</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Case Studies & Success Stories
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        See how Xeta Solutions delivers measurable outcomes in recruitment, testing, and mock interviews.
                    </p>
                </div>
            </section>

            {/* Case Studies */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-7xl mx-auto space-y-16">
                        {caseStudies.map((study, index) => (
                            <div key={index} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 observe-me slide-in-up">
                                <div className="mb-6">
                                    <span className="text-primary font-semibold text-sm uppercase">{study.company}</span>
                                    <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">{study.title}</h2>
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-8 mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-red-400 mb-3">The Challenge</h3>
                                        <p className="text-gray-300 leading-relaxed">{study.challenge}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary mb-3">Our Solution</h3>
                                        <p className="text-gray-300 leading-relaxed">{study.solution}</p>
                                    </div>
                                </div>
                                
                                <div className="grid md:grid-cols-3 gap-6 mb-8">
                                    {study.results.map((result, idx) => (
                                        <div key={idx} className="bg-gray-900/50 p-6 rounded-xl border border-gray-700">
                                            <result.icon className="text-primary text-3xl mb-3" />
                                            <div className="text-3xl font-bold text-white mb-1">{result.value}</div>
                                            <div className="text-gray-400">{result.metric}</div>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="bg-gradient-to-r from-primary/10 to-transparent border-l-4 border-primary p-6 rounded-r-xl">
                                    <FaQuoteLeft className="text-primary text-2xl mb-3" />
                                    <p className="text-gray-300 text-lg italic mb-4">"{study.testimonial.quote}"</p>
                                    <div>
                                        <div className="font-semibold text-white">{study.testimonial.author}</div>
                                        <div className="text-gray-400 text-sm">{study.testimonial.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Overall Impact */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="text-primary font-semibold uppercase observe-me fade-in">Impact</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                                Overall Impact
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-4 gap-8">
                            {[
                                { icon: FaUsers, value: '50K+', label: 'Candidates Assessed' },
                                { icon: FaCheckCircle, value: '200+', label: 'Organizations Served' },
                                { icon: FaClock, value: '80%', label: 'Time Saved' },
                                { icon: FaChartLine, value: '4.9/5', label: 'Client Satisfaction' }
                            ].map((stat, index) => (
                                <div key={index} className="text-center bg-gray-800 p-8 rounded-2xl border border-gray-700 observe-me zoom-in" style={{ transitionDelay: `${index * 100}ms` }}>
                                    <stat.icon className="text-primary text-4xl mx-auto mb-4" />
                                    <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                                    <div className="text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default CaseStudies;

