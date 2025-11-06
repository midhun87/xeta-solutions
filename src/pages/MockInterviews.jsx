import React, { useEffect } from 'react';

const MockInterviews = () => {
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
        <section id="mock-interviews" className="py-24 bg-gray-50/70">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-blue-600 font-semibold uppercase observe-me fade-in">Xeta Mock Interviews</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Experience Real Interviews Before the Real Job.
                    </h2>
                    <p className="text-lg text-gray-700 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Our program simulates the entire hiring process, from application to a final interview with professionals from top MNCs, giving you actionable feedback to secure your future.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Benefit 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me slide-in-up" style={{ transitionDelay: '200ms' }}>
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Industry Experts</h3>
                        <p className="text-gray-600">Get interviewed by professionals from top-tier companies.</p>
                    </div>
                    {/* Benefit 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me slide-in-up" style={{ transitionDelay: '300ms' }}>
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Real Feedback</h3>
                        <p className="text-gray-600">Receive detailed, constructive feedback on your performance.</p>
                    </div>
                    {/* Benefit 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me slide-in-up" style={{ transitionDelay: '400ms' }}>
                        <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Skill Evaluation</h3>
                        <p className="text-gray-600">Identify your strengths and weaknesses in a real-world setting.</p>
                    </div>
                    {/* Benefit 4 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me slide-in-up" style={{ transitionDelay: '500ms' }}>
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Career Growth</h3>
                        <p className="text-gray-600">Build confidence and improve your employability for placement season.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MockInterviews;