import React from 'react';
import { BookOpen } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-colors duration-500">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-islamic-pattern pointer-events-none"></div>
      
      <div className="relative flex items-center justify-center">
        {/* Outer Spinner */}
        <div className="w-20 h-20 border-4 border-accent/20 border-t-primary rounded-full animate-spin"></div>
        
        {/* Inner Icon */}
        <div className="absolute text-primary animate-pulse">
           <BookOpen size={28} />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;