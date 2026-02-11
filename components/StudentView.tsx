import React from 'react';
import { Book as BookIcon, GraduationCap, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { STUDENT_LEVELS } from '../constants';
import { Book } from '../types';

interface StudentViewProps {
  levelId: string | null;
  onBookSelect: (book: Book) => void;
}

const StudentView: React.FC<StudentViewProps> = ({ levelId, onBookSelect }) => {
  const { t, language } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const currentLevel = STUDENT_LEVELS.find(l => l.id === levelId);

  // If no level is selected or invalid ID, show all levels or a prompt
  // For now, we will just show the first level if none selected, or a placeholder
  if (!currentLevel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <GraduationCap size={64} className="text-primary mb-4 opacity-50" />
        <h2 className="text-2xl font-bold text-text mb-2">{t.student.selectLevel}</h2>
      </div>
    );
  }

  return (
    <section className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Header */}
      <div className="mb-12 text-center animate-fade-in">
         <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-4">
            <GraduationCap size={32} />
         </div>
         <h2 className="text-3xl font-bold text-primary mb-2">
            {language === 'ar' ? `المستوى ${currentLevel.title}` : `ئاستی ${currentLevel.title}`}
         </h2>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 lg:gap-8">
          {currentLevel.books.map((book) => (
            <div
              key={book.id}
              className="group bg-card-bg rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-accent/10 hover:-translate-y-1 sm:hover:-translate-y-2 cursor-pointer relative flex flex-col"
              onClick={() => onBookSelect(book)}
            >
              {/* Image Container */}
              <div className="relative aspect-[2/3] overflow-hidden bg-gray-200 w-full">
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Heart Button */}
                <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(book.id);
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-background/80 backdrop-blur-sm rounded-full text-text hover:text-primary hover:bg-white shadow-md transition-all z-10 hover:scale-110 active:scale-95 group-active:scale-95"
                    aria-label="Add to favorites"
                  >
                    <Heart size={16} className={`transition-colors ${isFavorite(book.id) ? "fill-primary text-primary" : ""}`} />
                </button>

                {/* Desktop Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 hidden sm:flex">
                    <span className="text-white font-medium flex items-center gap-2 text-sm">
                        {t.book.details} <BookIcon size={14} />
                    </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-lg font-bold text-text mb-1 leading-snug line-clamp-2 sm:line-clamp-1 group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-text-muted text-xs sm:text-sm font-medium line-clamp-1">
                    {book.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
    </section>
  );
};

export default StudentView;