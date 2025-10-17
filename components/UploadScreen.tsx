import React, { useState, ChangeEvent, DragEvent } from 'react';
import { UploadIcon, CameraIcon, ZaloIcon } from './icons';

interface UploadScreenProps {
  onImageSelect: (file: File) => void;
  setIsWebcamOpen: (isOpen: boolean) => void;
}

const UploadScreen: React.FC<UploadScreenProps> = ({ onImageSelect, setIsWebcamOpen }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImageSelect(e.target.files[0]);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-dark-bg text-light-text p-4 text-center">
      <header className="mb-12">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Avatar Studio AI
        </h1>
        <p className="mt-4 text-lg md:text-xl text-sub-text max-w-2xl">
          Upload a photo and watch AI craft ten unique, stunning avatars for you in moments.
        </p>
      </header>
      
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative w-full max-w-xl border-4 border-dashed rounded-2xl p-8 md:p-12 cursor-pointer transition-all duration-300 ${isDragging ? 'border-primary scale-105 bg-dark-bg/50' : 'border-gray-600 hover:border-gray-500'}`}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
          accept="image/*"
        />
        <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none">
          <UploadIcon className="w-16 h-16 text-gray-500" />
          <p className="text-xl font-semibold">Drag & drop your photo here</p>
          <p className="text-sub-text">or click to browse</p>
          <p className="text-xs text-gray-500 mt-2">Supports: PNG, JPG, WEBP</p>
        </div>
      </div>
      
      <div className="mt-8">
        <button 
          onClick={() => setIsWebcamOpen(true)}
          className="flex items-center gap-3 px-8 py-3 bg-secondary text-dark-bg font-bold rounded-full text-lg shadow-lg hover:scale-105 transform transition-transform duration-300"
        >
          <CameraIcon className="w-6 h-6" />
          Use Webcam
        </button>
      </div>

      <footer className="absolute bottom-4 w-full flex flex-col items-center justify-center gap-2">
        <a 
          href="https://zalo.me/g/sgkzgk550" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-full hover:bg-accent/40 transition-colors"
        >
          <ZaloIcon className="w-5 h-5" />
          <span className="font-semibold text-sm">Join our Zalo Group</span>
        </a>
        <p className="text-xs text-gray-600">Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default UploadScreen;