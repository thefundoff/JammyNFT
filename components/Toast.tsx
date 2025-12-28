
import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onHide: () => void;
  type?: 'success' | 'info' | 'error';
}

const Toast: React.FC<ToastProps> = ({ message, isVisible, onHide, type = 'info' }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onHide, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  const typeStyles = {
    info: 'bg-warm-blue',
    success: 'bg-warm-yellow',
    error: 'bg-primary',
  };

  return (
    <div className="fixed bottom-8 right-8 z-[110] animate-in slide-in-from-right duration-300">
      <div className={`${typeStyles[type]} border-4 border-black p-4 shadow-hard font-bold uppercase flex items-center gap-3`}>
        <i className="material-icons">notifications</i>
        {message}
      </div>
    </div>
  );
};

export default Toast;
