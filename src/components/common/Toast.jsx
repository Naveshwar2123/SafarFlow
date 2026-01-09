import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import './Toast.css';

const Toast = ({ message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="toast-container animate-slide-up">
            <CheckCircle size={20} className="toast-icon" />
            <span className="toast-message">{message}</span>
            <button onClick={onClose} className="toast-close">
                <X size={16} />
            </button>
        </div>
    );
};

export default Toast;
