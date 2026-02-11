import React, { useState, useMemo } from 'react';
import { Search, Filter, Book as BookIcon, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { BOOKS, CATEGORIES, STUDENT_LEVELS } from '../constants';
import { Book } from '../types';

interface BookListProps {
  onBookSelect: (book: Book) => void;
  showFavoritesOnly?: boolean;
}

const BookList: React.FC<BookListProps> = ({ onBookSelect, showFavoritesOnly = false }) => {
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = useMemo(() => {
    // 1. Get all student books flat array
    const allStudentBooks = STUDENT_LEVELS.flatMap(level => level.books);

    // 2. Determine source: 
    // If we are in Favorites view, we want to check ALL books (General + Student).
    // If we are in Library view, we usually just show General books (BOOKS).
    const sourceBooks = showFavoritesOnly ? [...BOOKS, ...allStudentBooks] : BOOKS;

    return sourceBooks.filter((book) => {
      // Filter by Favorites
      if (showFavoritesOnly && !isFavorite(book.id)) {
        return false;
      }

      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, showFavoritesOnly, isFavorite]);

  return (
    <section id="library" className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Title for Favorites View */}
      {showFavoritesOnly && (
        <div className="mb-8 text-center animate-fade-in">
           <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-4">
              <Heart size={32} className="fill-current" />
           </div>
           <h2 className="text-3xl font-bold text-primary mb-2">{t.favorites.title}</h2>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="mb-8 sm:mb-12 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between bg-card-bg p-4 sm:p-6 rounded-2xl shadow-sm border border-accent/10">
        <div className="relative flex-1 max-w-lg">
          <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none text-text-muted">
            <Search size={20} />
          </div>
          <input
            type="text"
            className="block w-full ps-11 pe-4 py-3 bg-background border-none rounded-xl text-text placeholder-text-muted/60 focus:ring-2 focus:ring-accent/50 focus:outline-none transition-shadow text-base"
            placeholder={t.filters.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar mask-gradient-right">
          <div className="flex items-center gap-2 text-text-muted whitespace-nowrap ps-1">
             <Filter size={18} />
             <span className="font-medium hidden sm:inline">{t.filters.allCategories}:</span>
          </div>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-background text-text hover:bg-accent/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid - 2 cols on mobile, optimized spacing */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 lg:gap-8">
          {filteredBooks.map((book) => (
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
                        {t.book.readNow} <BookIcon size={14} />
                    </span>
                </div>
              </div>
              
              {/* Content - Optimized for mobile */}
              <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] sm:text-xs font-bold text-accent uppercase tracking-wider bg-accent/10 px-1.5 py-0.5 rounded">
                      {book.category}
                      </span>
                  </div>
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
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-text-muted animate-fade-in">
          {showFavoritesOnly ? (
            <>
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                    <Heart size={40} className="opacity-50" />
                </div>
                <p className="text-xl font-medium">{t.favorites.empty}</p>
                <button 
                  onClick={() => window.location.reload()} // Simple way to reset, in real app better state management
                  className="mt-4 text-primary hover:underline"
                >
                  {t.hero.cta}
                </button>
            </>
          ) : (
            <>
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                    <BookIcon size={40} className="opacity-50" />
                </div>
                <p className="text-xl font-medium">{t.common.noResults}</p>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default BookList;