import React, { useEffect } from 'react';

const WhyUs = () => {
    useEffect(() => {
        // --- Scroll-based Animations ---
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
        <section id="why-us" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Text */}
                    <div className="observe-me slide-in-left">
                        <span className="text-blue-600 font-semibold uppercase">Why Xeta</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                            The Xeta Solutions Advantage
                        </h2>
                        <p className="text-lg text-gray-700 mb-8">
                            We don't just provide software; we provide an intelligent, integrated ecosystem. Our platform is built on a foundation of four key pillars to ensure your organization's success.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center">
                                <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="text-lg text-gray-800"><b>Accuracy:</b> AI-driven screening delivers the right talent, faster.</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="text-lg text-gray-800"><b>Security:</b> Unmatched integrity with our proctored lockdown client.</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="text-lg text-gray-800"><b>Efficiency:</b> Automate your entire workflow, from job post to selection.</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="text-lg text-gray-800"><b>Innovation:</b> A complete ecosystem for hiring, testing, and learning.</span>
                            </li>
                        </ul>
                    </div>
                    
                    {/* Right Column: Visual */}
                    <div className="relative h-96 observe-me slide-in-right">
                        {/* Base Card */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md h-auto bg-gradient-to-br from-blue-50 to-purple-100 rounded-3xl shadow-2xl p-6 floating">
                            <div className="w-full h-64 bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                                <p className="font-bold text-blue-900 text-lg">AI + Human Collaboration</p>
                                <div className="w-full h-12 bg-blue-200 rounded-lg animate-pulse mt-4"></div>
                                <div className="w-5/6 h-8 bg-purple-200 rounded-lg animate-pulse mt-3"></div>
                                <div className="w-full h-20 bg-gray-200 rounded-lg animate-pulse mt-3"></div>
                            </div>
                        </div>
                        {/* Overlay Icon 1 */}
                        <div className="absolute top-1/4 left-10 w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center text-blue-600 floating-delay">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.15 3.8-4.1 1.62c-.3.12-.6.29-.9.5-.3.2-.6.4-.9.7l-4.1 4.1c-.3.2-.6.4-.9.7-.2.3-.5.6-.7.9l-1.6 4.1"></path><path d="m3.8 21.15 4.1-1.62c.3-.12.6-.29.9-.5.3-.2.6-.4.9-.7l4.1-4.1c.3-.2.6-.4.9-.7.2-.3.5-.6.7-.9l1.6-4.1"></path><path d="M12 22v-4"></path><path d="M12 6V2"></path></svg>
                        </div>
                        {/* Overlay Icon 2 */}
                        <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center text-purple-600 floating-delay" style={{ animationDelay: '1s' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
