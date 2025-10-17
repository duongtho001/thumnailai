
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AppState } from './types';
import type { GeneratedAvatar, AvatarStyleInfo } from './types';
import { AVATAR_STYLES } from './constants';
import { generateAvatar } from './services/geminiService';
import UploadScreen from './components/UploadScreen';
import ProcessingScreen from './components/ProcessingScreen';
import ResultsScreen from './components/ResultsScreen';
import AvaAssistant from './components/AvaAssistant';

// FIX: Update fileToBase64 to return both base64 string and mimeType.
const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [meta, base64] = result.split(',');
      const mimeType = meta?.match(/:(.*?);/)?.[1];
      if (base64 && mimeType) {
        resolve({ base64, mimeType });
      } else {
        reject(new Error("Invalid file format for base64 conversion."));
      }
    };
    reader.onerror = (error) => reject(error);
  });

const WebcamCapture = ({ onCapture, onExit }: { onCapture: (file: File) => void, onExit: () => void }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let stream: MediaStream | null = null;
        const enableWebcam = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing webcam:", err);
                alert("Could not access webcam. Please check permissions.");
                onExit();
            }
        };

        enableWebcam();

        return () => {
            stream?.getTracks().forEach(track => track.stop());
        };
    }, [onExit]);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            if (context) {
                const video = videoRef.current;
                canvasRef.current.width = video.videoWidth;
                canvasRef.current.height = video.videoHeight;
                context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                canvasRef.current.toBlob((blob) => {
                    if (blob) {
                        onCapture(new File([blob], "webcam-capture.png", { type: "image/png" }));
                    }
                }, 'image/png');
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-dark-bg/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
            <video ref={videoRef} autoPlay playsInline className="rounded-lg shadow-lg w-full max-w-2xl aspect-video object-cover"></video>
            <canvas ref={canvasRef} className="hidden"></canvas>
            <div className="flex gap-4 mt-6">
                 <button onClick={handleCapture} className="px-6 py-3 bg-secondary text-dark-bg font-bold rounded-full text-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                    Capture Photo
                 </button>
                 <button onClick={onExit} className="px-6 py-3 bg-gray-600 text-light-text font-bold rounded-full text-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                    Cancel
                 </button>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [generatedAvatars, setGeneratedAvatars] = useState<GeneratedAvatar[]>([]);
  const [progress, setProgress] = useState(0);
  const [currentStyle, setCurrentStyle] = useState<AvatarStyleInfo | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);

  const handleImageSelect = useCallback(async (file: File) => {
    setAppState(AppState.PROCESSING);
    setIsWebcamOpen(false);
    setProgress(0);
    setGeneratedAvatars([]);
    setErrorMessage(null);
    setCurrentStyle(null);

    try {
      // FIX: Get mimeType from file and pass it to generateAvatar.
      const { base64: base64Image, mimeType } = await fileToBase64(file);
      const promises = AVATAR_STYLES.map(async (style) => {
        try {
          setCurrentStyle(style);
          // FIX: Pass mimeType to generateAvatar function.
          const generatedImageBase64 = await generateAvatar(base64Image, mimeType, style);
          return {
            style: style,
            url: `data:image/png;base64,${generatedImageBase64}`,
          };
        } catch (error) {
          console.error(`Failed generation for ${style.name}:`, error);
          // Return null or a specific error object for failed items
          return { style, url: null, error: true };
        }
      });
      
      let completed = 0;
      const total = AVATAR_STYLES.length;
      const results: GeneratedAvatar[] = [];
      
      for (const promise of promises) {
        const result = await promise;
        completed++;
        setProgress((completed / total) * 100);
        if (result && !result.error && result.url) {
          results.push(result as GeneratedAvatar);
        }
      }

      setGeneratedAvatars(results);

      if(results.length === 0){
          throw new Error("All avatar generations failed. Please try a different image or check your connection.");
      }

      setAppState(AppState.RESULTS);
    } catch (error) {
      const message = error instanceof Error ? error.message : "An unknown error occurred.";
      setErrorMessage(message);
      setAppState(AppState.ERROR);
    }
  }, []);

  const handleReset = () => {
    setAppState(AppState.UPLOAD);
    setGeneratedAvatars([]);
    setProgress(0);
    setErrorMessage(null);
    setCurrentStyle(null);
  };
  
  const getAvaMessage = () => {
      switch (appState) {
          case AppState.UPLOAD:
              return "Choose your vibe! Upload a photo to get started.";
          case AppState.PROCESSING:
              return `Your avatars are shining! I'm currently crafting the ${currentStyle?.name || ''} style.`;
          case AppState.RESULTS:
              return "Voilà! Ten new versions of you. Which one is your favorite?";
          case AppState.ERROR:
              return "Oh no, something went wrong. Let's try that again!";
          default:
              return "Welcome to the Avatar Studio!";
      }
  }

  const renderContent = () => {
    switch (appState) {
      case AppState.PROCESSING:
        return <ProcessingScreen progress={progress} currentStyle={currentStyle} />;
      case AppState.RESULTS:
        return <ResultsScreen generatedAvatars={generatedAvatars} onReset={handleReset} />;
      case AppState.ERROR:
        return (
          <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-light-text text-center">
            <h2 className="text-3xl font-bold text-red-500">An Error Occurred</h2>
            <p className="mt-2 text-sub-text max-w-md">{errorMessage}</p>
            <button onClick={handleReset} className="mt-8 px-6 py-3 bg-primary text-dark-bg font-bold rounded-full">
              Try Again
            </button>
          </div>
        );
      case AppState.UPLOAD:
      default:
        return <UploadScreen onImageSelect={handleImageSelect} setIsWebcamOpen={setIsWebcamOpen}/>;
    }
  };

  return (
    <main>
      {renderContent()}
      <AvaAssistant message={getAvaMessage()} />
      {isWebcamOpen && <WebcamCapture onCapture={handleImageSelect} onExit={() => setIsWebcamOpen(false)} />}
    </main>
  );
};

export default App;
