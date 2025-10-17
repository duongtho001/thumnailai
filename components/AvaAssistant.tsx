
import React from 'react';

interface AvaAssistantProps {
  message: string;
}

const AvaAssistant: React.FC<AvaAssistantProps> = ({ message }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3 animate-fade-in-up">
      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-lg rounded-br-none shadow-lg max-w-xs">
        <p className="text-sm text-light-text font-medium">{message}</p>
      </div>
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4E54C8] to-[#8F94FB] flex items-center justify-center text-2xl shadow-glow-blue">
        👩‍🎨
      </div>
    </div>
  );
};

export default AvaAssistant;
