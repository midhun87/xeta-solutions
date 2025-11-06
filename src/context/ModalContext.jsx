import React, { createContext, useContext, useState } from 'react';
import Modal from '../components/Modal';
import RequestDemoForm from '../components/forms/RequestDemoForm';
import GetStartedForm from '../components/forms/GetStartedForm';
import PartnerWithUsForm from '../components/forms/PartnerWithUsForm';

const ModalContext = createContext();

export const useModal = () => {
    return useContext(ModalContext);
};

export const ModalProvider = ({ children }) => {
    const [openModalId, setOpenModalId] = useState(null);

    const openModal = (id) => {
        setOpenModalId(id);
    };

    const closeModal = () => {
        setOpenModalId(null);
    };

    const renderModalContent = () => {
        switch (openModalId) {
            case 'request-demo-modal':
                return (
                    <Modal
                        id="request-demo-modal"
                        title="Book a Demo"
                        description="Fill out the form below and we'll get back to you."
                        isOpen={openModalId === 'request-demo-modal'}
                        onClose={closeModal}
                    >
                        <RequestDemoForm onClose={closeModal} />
                    </Modal>
                );
            case 'get-started-modal':
                return (
                    <Modal
                        id="get-started-modal"
                        title="Get Started with Xeta"
                        description="Fill out the form below and we'll get back to you."
                        isOpen={openModalId === 'get-started-modal'}
                        onClose={closeModal}
                    >
                        <GetStartedForm onClose={closeModal} />
                    </Modal>
                );
            case 'partner-with-us-modal':
                return (
                    <Modal
                        id="partner-with-us-modal"
                        title="Partner With Us"
                        description="Fill out the form below and we'll get back to you."
                        isOpen={openModalId === 'partner-with-us-modal'}
                        onClose={closeModal}
                    >
                        <PartnerWithUsForm onClose={closeModal} />
                    </Modal>
                );
            default:
                return null;
        }
    };

    return (
        <ModalContext.Provider value={{ openModal, closeModal }}>
            {children}
            {renderModalContent()}
        </ModalContext.Provider>
    );
};
