import React, { useEffect } from 'react';
import { useModal } from '../context/ModalContext';

const CTA = () => {
    const { openModal } = useModal();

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
        <section id="cta" className="py-24 cta-gradient text-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 observe-me fade-in">
                    Join the Future of Smart Hiring and Learning with Xeta Solutions.
                </h2>
                <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 observe-me fade-in" style={{ transitionDelay: '200ms' }}>
                    Get in touch with our team for a personalized demo and see how our integrated ecosystem can transform your organization.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 observe-me fade-in" style={{ transitionDelay: '400ms' }}>
                    <button onClick={() => openModal('get-started-modal')} className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                        Get Started
                    </button>
                    <button onClick={() => openModal('partner-with-us-modal')} className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                        Partner With Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
