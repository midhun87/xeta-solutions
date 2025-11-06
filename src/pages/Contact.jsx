import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle form submission
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <>
            {/* Hero Section */}
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">Get in Touch</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Contact Xeta Solutions
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Get in touch for collaborations, partnerships, or investor discussions with Xeta Solutions.
                    </p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Contact Information */}
                            <div className="observe-me slide-in-left">
                                <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>
                                
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <FaEnvelope className="text-primary text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                                            <a href="mailto:info@xetasolutions.in" className="text-gray-400 hover:text-primary transition-colors">
                                                info@xetasolutions.in
                                            </a>
                                            <br />
                                            <a href="mailto:sales@xetasolutions.in" className="text-gray-400 hover:text-primary transition-colors">
                                                sales@xetasolutions.in
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <FaPhone className="text-accent text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white mb-1">Phone</h3>
                                            <a href="tel:+919010408899" className="text-gray-400 hover:text-accent transition-colors">
                                                +91 9010408899
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-secondary text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white mb-1">Address</h3>
                                            <p className="text-gray-400">
                                                Xeta Solutions<br />
                                                India
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Social Links */}
                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                                    <div className="flex gap-4">
                                        <a 
                                            href="https://www.linkedin.com/company/109604953/" 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                                            aria-label="LinkedIn"
                                        >
                                            <FaLinkedin className="text-gray-400 hover:text-white text-xl" />
                                        </a>
                                        <a 
                                            href="#" 
                                            className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                                            aria-label="Twitter"
                                        >
                                            <FaTwitter className="text-gray-400 hover:text-white text-xl" />
                                        </a>
                                        <a 
                                            href="#" 
                                            className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                                            aria-label="Instagram"
                                        >
                                            <FaInstagram className="text-gray-400 hover:text-white text-xl" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Contact Form */}
                            <div className="observe-me slide-in-right">
                                <h2 className="text-3xl font-bold text-white mb-8">Send us a Message</h2>
                                
                                {isSubmitted ? (
                                    <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
                                        <p className="text-green-400 font-semibold">Thank you! Your message has been sent.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                            />
                                        </div>
                                        
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                            />
                                        </div>
                                        
                                        <div>
                                            <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                                                Subject *
                                            </label>
                                            <input
                                                type="text"
                                                id="subject"
                                                name="subject"
                                                required
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                            />
                                        </div>
                                        
                                        <div>
                                            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                                Message *
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows="6"
                                                required
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                                            ></textarea>
                                        </div>
                                        
                                        <button
                                            type="submit"
                                            className="w-full bg-primary text-dark px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-accent transition-all duration-300 transform hover:scale-105"
                                        >
                                            Send Message
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;

