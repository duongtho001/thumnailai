import React, { useState } from 'react';
import type { GeneratedAvatar } from '../types';
import { DownloadIcon, ShareIcon, ResetIcon, ZaloIcon } from './icons';

interface ResultsScreenProps {
  generatedAvatars: GeneratedAvatar[];
  onReset: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ generatedAvatars, onReset }) => {
    const [selectedAvatar, setSelectedAvatar] = useState<GeneratedAvatar | null>(generatedAvatars[0] || null);

    const handleDownload = (avatar: GeneratedAvatar) => {
        const link = document.createElement('a');
        link.href = avatar.url;
        link.download = `avatar-${avatar.style.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleShare = async (avatar: GeneratedAvatar) => {
        try {
            const response = await fetch(avatar.url);
            const blob = await response.blob();
            const file = new File([blob], `avatar-${avatar.style.id}.png`, { type: 'image/png' });

            if (navigator.share && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: `My ${avatar.style.name} Avatar!`,
                    text: `Check out my new avatar created with Avatar Studio AI! #AvatarStudioAI`,
                    files: [file],
                });
            } else {
                alert("Sharing is not supported on this browser, but you can download the image!");
            }
        } catch (error) {
            console.error('Error sharing:', error);
            alert('Could not share the avatar. Please try downloading it instead.');
        }
    };
    
  return (
    <div className="min-h-screen w-full bg-dark-bg text-light-text p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Your Avatars Are Ready!
        </h1>
        <p className="mt-3 text-lg text-sub-text">
          Explore your new digital personas. Select one to view it larger.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Main Display */}
        <div className="lg:col-span-2 bg-dark-accent rounded-2xl p-4 flex flex-col items-center justify-center aspect-square shadow-lg">
            {selectedAvatar ? (
                 <div className="w-full h-full flex flex-col">
                    <img 
                        src={selectedAvatar.url} 
                        alt={`Generated avatar in ${selectedAvatar.style.name} style`}
                        className="w-full h-full object-contain rounded-lg"
                    />
                    <div className="mt-4 text-center">
                        <h3 className="text-2xl font-bold" style={{color: selectedAvatar.style.color}}>{selectedAvatar.style.name}</h3>
                        <p className="text-sm text-sub-text mt-1">{selectedAvatar.style.description}</p>
                    </div>
                     <div className="flex justify-center gap-4 mt-auto pt-4">
                        <button onClick={() => handleDownload(selectedAvatar)} className="flex items-center gap-2 px-6 py-2 bg-primary text-dark-bg font-bold rounded-full hover:scale-105 transform transition-transform duration-300">
                            <DownloadIcon className="w-5 h-5" /> Download
                        </button>
                        <button onClick={() => handleShare(selectedAvatar)} className="flex items-center gap-2 px-6 py-2 bg-secondary text-dark-bg font-bold rounded-full hover:scale-105 transform transition-transform duration-300">
                           <ShareIcon className="w-5 h-5" /> Share
                        </button>
                    </div>
                 </div>
            ) : (
                <div className="text-center text-sub-text">
                    <p>No avatars were generated successfully.</p>
                </div>
            )}
        </div>

        {/* Thumbnail Grid */}
        <div className="lg:col-span-1 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-3">
          {generatedAvatars.map((avatar) => (
            <div
              key={avatar.style.id}
              onClick={() => setSelectedAvatar(avatar)}
              className={`relative cursor-pointer rounded-lg overflow-hidden aspect-square transition-all duration-300 ${selectedAvatar?.style.id === avatar.style.id ? 'ring-4 ring-primary scale-105' : 'hover:scale-105 opacity-70 hover:opacity-100'}`}
            >
              <img src={avatar.url} alt={avatar.style.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1 text-center">
                <p className="text-xs font-semibold truncate">{avatar.style.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center mt-12 flex flex-col items-center gap-4">
        <button 
          onClick={onReset}
          className="flex items-center gap-3 mx-auto px-8 py-3 bg-gray-700 text-light-text font-bold rounded-full text-lg shadow-lg hover:bg-gray-600 transform transition-colors duration-300"
        >
          <ResetIcon className="w-6 h-6" />
          Create New Avatars
        </button>
        <a 
          href="https://zalo.me/g/sgkzgk550" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-full hover:bg-accent/40 transition-colors"
        >
          <ZaloIcon className="w-5 h-5" />
          <span className="font-semibold text-sm">Share in our Zalo Group!</span>
        </a>
      </div>

    </div>
  );
};

export default ResultsScreen;