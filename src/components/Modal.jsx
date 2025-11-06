import React, { useEffect, useRef } from 'react';

const Modal = ({ id, title, description, children, onClose, isOpen }) => {
    const modalRef = useRef(null);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            document.body.style.overflow = 'auto'; // Restore background scrolling
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    const handleOverlayClick = (event) => {
        if (modalRef.current && event.target === modalRef.current) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div id={id} className="modal fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm" onClick={handleOverlayClick} ref={modalRef}>
            <div className="modal-content bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl max-w-lg w-11/12 relative animate-fadeInScale">
                <button className="close-button absolute top-4 right-6 text-gray-400 hover:text-white text-3xl font-bold" onClick={onClose}>
                    &times;
                </button>
                <h2 className="text-3xl font-bold text-white mb-4 gradient-text">{title}</h2>
                <p className="text-gray-300 mb-6">{description}</p>
                {children}
            </div>
        </div>
    );
};

export default Modal;