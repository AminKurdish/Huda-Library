import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, MessageCircle } from 'lucide-react';

interface HeroProps {
  onViewChange: (view: 'library' | 'favorites' | 'about' | 'contact') => void;
}

const Hero: React.FC<HeroProps> = ({ onViewChange }) => {
  const { t } = useLanguage();

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onViewChange('contact');
  };

  return (
    <div className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32 transition-colors duration-300">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 bg-islamic-pattern pointer-events-none"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
            <div className="p-4 rounded-full bg-accent/10 text-primary animate-pulse-slow">
                <BookOpen size={48} strokeWidth={1.5} />
            </div>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight tracking-tight">
          {t.hero.title}
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-text-muted leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#contact"
            onClick={handleCtaClick}
            className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg shadow-lg shadow-primary/30 hover:bg-secondary hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <MessageCircle size={20} />
            {t.hero.cta}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;