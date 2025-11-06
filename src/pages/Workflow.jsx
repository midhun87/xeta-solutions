import React, { useEffect } from 'react';

const Workflow = () => {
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
        <section id="workflow" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-blue-600 font-semibold uppercase observe-me fade-in">How It Works</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Your End-to-End Hiring Workflow
                    </h2>
                    <p className="text-lg text-gray-700 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        We automate every step, from the initial job post to the final offer, ensuring a seamless and secure process.
                    </p>
                </div>

                <div className="timeline observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                    {/* Step 1: Job Posting */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-blue-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">1. Job Posting</h4>
                        <p className="text-sm text-gray-600">Post jobs and target specific colleges or open applications.</p>
                    </div>
                    {/* Step 2: AI Screening */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-purple-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"></path><rect x="4" y="4" width="16" height="16" rx="2"></rect><path d="M2 14h2"></path><path d="M2 10h2"></path><path d="M10 2h2"></path><path d="M14 2h2"></path><path d="M20 10h2"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">2. AI Screening</h4>
                        <p className="text-sm text-gray-600">Auto-verify documents and score resumes against the job description.</p>
                    </div>
                    {/* Step 3: Test Assignment */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-teal-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16" y1="8" x2="8" y2="8"></line><line x1="16" y1="12" x2="8" y2="12"></line><line x1="10" y1="16" x2="8" y2="16"></line><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">3. Test Assignment</h4>
                        <p className="text-sm text-gray-600">Assign coding, aptitude, or MCQ tests to shortlisted candidates.</p>
                    </div>
                    {/* Step 4: Secure Proctoring */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">4. Proctoring</h4>
                        <p className="text-sm text-gray-600">Candidates take tests in the secure, AI-monitored Testify client.</p>
                    </div>
                    {/* Step 5: Interview */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-pink-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">5. Interview</h4>
                        <p className="text-sm text-gray-600">Auto-schedule and conduct in-person or online interviews.</p>
                    </div>
                    {/* Step 6: Selection */}
                    <div className="timeline-step">
                        <div className="timeline-icon text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900">6. Selection</h4>
                        <p className="text-sm text-gray-600">Analyze feedback and analytics to make the final hiring decision.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Workflow;