
import React from 'react';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  bgColor?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, bgColor = 'bg-white' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div 
        className={`${bgColor} border-4 border-black shadow-hard-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-in zoom-in duration-200`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b-4 border-black p-6 flex justify-between items-center bg-black text-white">
          <h3 className="font-display text-3xl uppercase tracking-wider">{title}</h3>
          <button 
            onClick={onClose}
            className="w-10 h-10 border-2 border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <i className="material-icons">close</i>
          </button>
        </div>
        <div className="p-8">
          {children}
          <div className="mt-8 flex justify-end">
            <Button onClick={onClose} variant="outline">Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
