import React, { useEffect } from 'react';
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';

const Blog = () => {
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

    const blogPosts = [
        {
            title: 'The Future of AI in Recruitment: Trends and Predictions',
            excerpt: 'Explore how artificial intelligence is revolutionizing the recruitment industry and what to expect in the coming years.',
            category: 'AI & Recruitment',
            date: 'March 15, 2024',
            author: 'Xeta Solutions Team',
            readTime: '5 min read',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800'
        },
        {
            title: 'Secure Online Assessments: Best Practices for Institutions',
            excerpt: 'Learn how to implement secure online assessments while maintaining test integrity and preventing cheating.',
            category: 'Security',
            date: 'March 10, 2024',
            author: 'Xeta Solutions Team',
            readTime: '7 min read',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800'
        },
        {
            title: 'Mock Interviews: Why They Matter for Career Success',
            excerpt: 'Discover the importance of mock interviews in preparing for real job opportunities and improving interview skills.',
            category: 'Career Development',
            date: 'March 5, 2024',
            author: 'Xeta Solutions Team',
            readTime: '6 min read',
            image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800'
        },
        {
            title: 'Gamification in Learning: Boosting Engagement and Outcomes',
            excerpt: 'How gamified learning platforms like QuizCom are transforming education and improving student engagement.',
            category: 'Education Technology',
            date: 'February 28, 2024',
            author: 'Xeta Solutions Team',
            readTime: '5 min read',
            image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800'
        },
        {
            title: 'Automated Resume Screening: Saving Time and Improving Quality',
            excerpt: 'Learn how AI-powered resume screening can help HR teams save time while identifying the best candidates.',
            category: 'HR Technology',
            date: 'February 20, 2024',
            author: 'Xeta Solutions Team',
            readTime: '6 min read',
            image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800'
        },
        {
            title: 'Building a Scalable Learning Management System',
            excerpt: 'Key considerations for building and deploying a scalable learning platform that grows with your organization.',
            category: 'Technology',
            date: 'February 15, 2024',
            author: 'Xeta Solutions Team',
            readTime: '8 min read',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800'
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="relative py-32 bg-gradient-to-br from-gray-900 via-dark to-gray-900">
                <div className="container mx-auto px-6 text-center">
                    <span className="eyebrow observe-me fade-in">Insights & Updates</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 observe-me fade-in" style={{ transitionDelay: '150ms' }}>
                        Insights & Blog
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto observe-me fade-in" style={{ transitionDelay: '300ms' }}>
                        Explore AI trends and digital transformation insights in recruitment, learning, and testing from Xeta Solutions.
                    </p>
                </div>
            </section>

            {/* Blog Posts */}
            <section className="py-24 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {blogPosts.map((post, index) => (
                            <article 
                                key={index} 
                                className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-primary transition-all observe-me zoom-in group cursor-pointer"
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="h-48 bg-gray-700 overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                        <span className="text-gray-500 text-sm">Image Placeholder</span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-primary text-sm font-semibold">{post.category}</span>
                                        <span className="text-gray-500">•</span>
                                        <span className="text-gray-500 text-sm">{post.readTime}</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-400 mb-4 line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <FaCalendar />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaUser />
                                            <span>{post.author}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all">
                                        <span>Read More</span>
                                        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Blog;

