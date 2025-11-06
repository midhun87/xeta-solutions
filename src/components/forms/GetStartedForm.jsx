import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaBuilding, FaPhone, FaCommentDots, FaListUl, FaPaperPlane } from 'react-icons/fa';

const GetStartedForm = ({ onClose }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setIsSubmitted(true);
                setIsError(false);
            } else {
                setIsError(true);
                setIsSubmitted(false);
            }
        } catch (error) {
            setIsError(true);
            setIsSubmitted(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-bold text-green-600 mb-4">Thank You!</h2>
                <p className="text-gray-700">Your submission has been received. Our team will get in touch with you shortly.</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Oops!</h2>
                <p className="text-gray-700">Something went wrong. Please try again later.</p>
            </div>
        );
    }

    return (
        <form action="https://formspree.io/f/xyzbelvz" method="POST" className="space-y-5" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="New 'Get Started' Inquiry from Xeta Website" />
            <div>
                <label htmlFor="start_name" className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaUser /></span>
                    <input type="text" id="start_name" name="name" required className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="John Doe" />
                </div>
            </div>
            <div>
                <label htmlFor="start_email" className="block text-sm font-semibold text-gray-300 mb-2">Work Email</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaEnvelope /></span>
                    <input type="email" id="start_email" name="email" required className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="you@company.com" />
                </div>
            </div>
            <div>
                <label htmlFor="start_company" className="block text-sm font-semibold text-gray-300 mb-2">Company Name</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaBuilding /></span>
                    <input type="text" id="start_company" name="company" required className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Acme Corp" />
                </div>
            </div>
            <div>
                <label htmlFor="start_phone" className="block text-sm font-semibold text-gray-300 mb-2">Phone Number (Optional)</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaPhone /></span>
                    <input type="tel" id="start_phone" name="phone" className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="+91 90000 00000" />
                </div>
            </div>
            <div>
                <label htmlFor="start_interest" className="block text-sm font-semibold text-gray-300 mb-2">I'm interested in...</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaListUl /></span>
                    <select id="start_interest" name="interest" className="appearance-none pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                        <option>Hiring & Recruitment</option>
                        <option>Secure Assessments</option>
                        <option>Learning & Development (LAC)</option>
                        <option>Mock Interviews</option>
                        <option>Other</option>
                    </select>
                </div>
            </div>
            <div>
                <label htmlFor="start_message" className="block text-sm font-semibold text-gray-300 mb-2">Message (Optional)</label>
                <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-400"><FaCommentDots /></span>
                    <textarea id="start_message" name="message" rows="4" className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Tell us about your goals..."></textarea>
                </div>
            </div>
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-primary text-dark px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:bg-accent transition-all duration-300 transform hover:scale-105">
                <FaPaperPlane /> Submit
            </button>
        </form>
    );
};

export default GetStartedForm;
