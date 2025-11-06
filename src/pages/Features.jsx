import React, { useEffect } from 'react';

const Features = () => {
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
        <section id="features" className="py-24 bg-gray-50/70">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-blue-600 font-semibold uppercase observe-me fade-in">Key Features</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Everything You Need, All in One Place
                    </h2>
                    <p className="text-lg text-gray-700 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Our platform is packed with powerful features designed to automate, secure, and enhance your entire talent lifecycle.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><path d="M12 8V4H8"></path><rect x="4" y="4" width="16" height="16" rx="2"></rect><path d="M2 14h2"></path><path d="M2 10h2"></path><path d="M10 2h2"></path><path d="M14 2h2"></path><path d="M20 10h2"></path><path d="M20 14h2"></path><path d="M14 22h2"></path><path d="M10 22h2"></path></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">AI-Driven Screening</h3>
                        <p className="text-gray-600">Automated resume scoring and ID verification to shortlist the best candidates faster.</p>
                    </div>
                    {/* Feature 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in" style={{ transitionDelay: '100ms' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path><path d="M12 21v-4"></path><path d="M12 3v4"></path><path d="m4.93 4.93 2.83 2.83"></path><path d="m16.24 16.24 2.83 2.83"></path><path d="m4.93 19.07 2.83-2.83"></path><path d="m16.24 7.76 2.83-2.83"></path></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Secure AI Proctoring</h3>
                        <p className="text-gray-600">Advanced behavior monitoring and a lockdown client ensure 100% test integrity.</p>
                    </div>
                    {/* Feature 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in" style={{ transitionDelay: '200ms' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Analytics & Reporting</h3>
                        <p className="text-gray-600">Actionable insights from application to hire, with detailed performance metrics.</p>
                    </div>
                    {/* Feature 4 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in" style={{ transitionDelay: '300ms' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.89Z"></path><path d="M18 2h-1.17a2 2 0 0 0-1.76.82l-1.9 2.53a2 2 0 0 1-1.76.82H9.22a2 2 0 0 0-1.76.82L5.56 8.7a2 2 0 0 1-1.76.82H2v4h4.83a2 2 0 0 0 1.76-.82l1.9-2.53a2 2 0 0 1 1.76-.82h2.78a2 2 0 0 1 1.76.82l1.9 2.53a2 2 0 0 0 1.76.82H22v-4h-1.17a2 2 0 0 0-1.76-.82l-1.9-2.53a2 2 0 0 1-1.76-.82Z"></path></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Integrated Workflow</h3>
                        <p className="text-gray-600">A seamless flow from job posting, to testing, to automated interview scheduling.</p>
                    </div>
                    {/* Feature 5 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in" style={{ transitionDelay: '400ms' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><path d="m3.8 6.88 4.1 1.62c.3.12.6.29.9.5.3.2.6.4.9.7l4.1 4.1c.3.2.6.4.9.7.2.3.5.6.7.9l-1.6 4.1"></path><path d="m21.15 3.8-4.1 1.62c-.3.12-.6.29-.9.5-.3.2-.6.4-.9.7l-4.1 4.1c.3.2.6.4.9.7-.2.3.5.6-.7.9l-1.6 4.1"></path><path d="M12 22v-4"></path><path d="M12 6V2"></path></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Gamified Quizzes</h3>
                        <p className="text-gray-600">Boost engagement in classrooms and corporate events with live, competitive quizzes.</p>
                    </div>
                    {/* Feature 6 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover-glow observe-me zoom-in" style={{ transitionDelay: '500ms' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 mb-4"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Interview Panels</h3>
                        <p className="text-gray-600">Get real-world interview practice and detailed feedback from top industry professionals.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;