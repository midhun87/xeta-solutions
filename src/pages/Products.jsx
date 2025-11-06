import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Products = () => {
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

    const products = [
        {
            id: 'hirewithus',
            name: 'HireWithUS',
            description: 'End-to-end AI-powered hiring automation platform.',
            icon: 'https://res.cloudinary.com/dpz44zf0z/image/upload/v1760086493/HireWithUS_wtn0pc.png',
            color: 'blue',
            bgColor: 'bg-blue-100',
            textColor: 'text-blue-600',
            borderColor: 'border-blue-600',
            gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)'
        },
        {
            id: 'testify-secure-test',
            name: 'Testify – Secure Test',
            description: 'Lockdown client with AI proctoring for 100% integrity.',
            icon: 'https://res.cloudinary.com/dpz44zf0z/image/upload/v1761650380/TESTIFY-SECURE_TEST_kkr1v2.png',
            color: 'red',
            bgColor: 'bg-red-100',
            textColor: 'text-red-600',
            borderColor: 'border-red-600',
            gradient: 'linear-gradient(135deg, #ef4444, #dc2626)'
        },
        {
            id: 'testify-lac',
            name: 'Testify – LAC',
            description: 'Learn, Assess, Code. The all-in-one platform for tech upskilling.',
            icon: 'https://res.cloudinary.com/dpz44zf0z/image/upload/v1756037774/Gemini_Generated_Image_eu0ib0eu0ib0eu0i_z0amjh.png',
            color: 'purple',
            bgColor: 'bg-purple-100',
            textColor: 'text-purple-600',
            borderColor: 'border-purple-600',
            gradient: 'linear-gradient(135deg, #9333ea, #7c3aed)'
        },
        {
            id: 'quizcom',
            name: 'QuizCom',
            description: 'Live interactive quizzes with real-time leaderboards.',
            icon: 'quiz',
            color: 'teal',
            bgColor: 'bg-teal-100',
            textColor: 'text-teal-600',
            borderColor: 'border-teal-600',
            gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)'
        },
        {
            id: 'xeta-mock-interviews',
            name: 'Xeta Mock Interviews',
            description: 'Real interview simulations with industry experts.',
            icon: 'interview',
            color: 'pink',
            bgColor: 'bg-pink-100',
            textColor: 'text-pink-600',
            borderColor: 'border-pink-600',
            gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
        }
    ];

    return (
        <section id="products" className="py-24 bg-dark min-h-screen">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="eyebrow observe-me fade-in">Our Product Suite</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        AI-Powered Hiring, Testing & Learning Platforms
                    </h1>
                    <p className="text-lg text-gray-300 observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Explore Xeta Solutions' product suite — comprehensive solutions for recruitment, assessment, learning, and mock interviews.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {products.map((product, index) => (
                        <Link
                            key={product.id}
                            to={`/products/${product.id}`}
                            className="group card h-96 observe-me zoom-in"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="card-inner h-full">
                                {/* Front */}
                                <div className={`card-front bg-gray-800 shadow-xl p-8 flex flex-col justify-between border border-gray-700 group-hover:border-${product.color}-500 transition-all`}>
                                    <div>
                                        <div className={`${product.bgColor} p-4 rounded-full inline-block mb-6 w-20 h-20 flex items-center justify-center`}>
                                            {product.icon === 'quiz' ? (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${product.textColor} product-card-img`}>
                                                    <line x1="18" y1="20" x2="18" y2="10"></line>
                                                    <line x1="12" y1="20" x2="12" y2="4"></line>
                                                    <line x1="6" y1="20" x2="6" y2="14"></line>
                                                </svg>
                                            ) : product.icon === 'interview' ? (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${product.textColor} product-card-img`}>
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                                    <circle cx="9" cy="7" r="4"></circle>
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                                </svg>
                                            ) : (
                                                <img src={product.icon} alt={`${product.name} Logo`} className="product-card-img" />
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
                                        <p className="text-gray-400">{product.description}</p>
                                    </div>
                                    <div className="flex items-center gap-2 mt-4">
                                        <span className={`font-semibold ${product.textColor} group-hover:animate-pulse`}>Learn More</span>
                                        <FaArrowRight className={`${product.textColor} transition-transform group-hover:translate-x-2`} />
                                    </div>
                                </div>
                                {/* Back */}
                                <div className="card-back p-8 text-white flex flex-col justify-center" style={{ backgroundImage: product.gradient }}>
                                    <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                                    <p className="text-blue-50 mb-4">{product.description}</p>
                                    <div className="flex items-center gap-2 mt-auto">
                                        <span className="font-semibold">Explore Details</span>
                                        <FaArrowRight className="transition-transform group-hover:translate-x-2" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
