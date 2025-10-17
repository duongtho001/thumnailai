
import React from 'react';
import type { AvatarStyleInfo } from '../types';
import { AVATAR_STYLES } from '../constants';

interface ProcessingScreenProps {
  progress: number;
  currentStyle: AvatarStyleInfo | null;
}

const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ progress, currentStyle }) => {
  const totalStyles = AVATAR_STYLES.length;
  const currentStep = Math.min(totalStyles, Math.floor(progress / (100 / totalStyles)) + 1);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-dark-bg text-light-text p-4">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Crafting Your Avatars...
        </h2>
        <p className="mt-3 text-lg text-sub-text">
          Our AI is exploring different dimensions to bring your new self to life.
        </p>
      </div>

      <div className="w-full max-w-2xl mt-12">
        <div className="relative pt-1">
          <div className="flex mb-2 items-center justify-between">
            <div>
              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-dark-bg" style={{ backgroundColor: currentStyle?.color || '#8F94FB' }}>
                {currentStyle?.name || 'Getting started...'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold inline-block text-primary">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
          <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-dark-accent">
            <div
              style={{ width: `${progress}%` }}
              className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            ></div>
          </div>
          <p className="text-center text-sm text-sub-text">
              Step {currentStep} of {totalStyles}
          </p>
        </div>
      </div>
      
      <div className="mt-12 w-full max-w-4xl grid grid-cols-5 md:grid-cols-10 gap-2 px-4">
        {AVATAR_STYLES.map((style, index) => {
          const isCompleted = index < currentStep -1;
          const isCurrent = index === currentStep - 1;
          
          return (
            <div key={style.id} className="flex flex-col items-center gap-2">
                <div 
                  className={`
                    w-12 h-12 md:w-16 md:h-16 rounded-full bg-cover bg-center transition-all duration-300
                    ${isCompleted ? 'grayscale-0 opacity-100 ring-2 ring-primary' : 'grayscale opacity-50'}
                    ${isCurrent ? 'animate-pulse scale-110 ring-2 ring-secondary' : ''}
                  `}
                  style={{ backgroundImage: `url(${style.imageUrl})` }}
                ></div>
                <p className={`text-xs text-center transition-colors duration-300 ${isCompleted || isCurrent ? 'text-light-text' : 'text-gray-500'}`}>
                    {style.name}
                </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProcessingScreen;
