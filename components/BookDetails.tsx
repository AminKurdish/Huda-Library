import React, { useState } from 'react';
import { X, Calendar, User, BookOpen, Layers, Bookmark, Download, Heart, ClipboardList, Share2, Check, Eye } from 'lucide-react';
import { Book } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { BOOKS, EXAMS } from '../constants';
import ExamModal from './ExamModal';

interface BookDetailsProps {
  book: Book | null;
  onClose: () => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, onClose }) => {
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [showShareSuccess, setShowShareSuccess] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [showExam, setShowExam] = useState(false);

  if (!book) return null;

  const isFav = isFavorite(book.id);

  // Filter related books (Same Category, excluding current book)
  const relatedBooks = BOOKS
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 3); // Limit to 3

  const handleExamClick = () => {
    // Check if exam exists for this book
    if (EXAMS[book.id]) {
        setShowExam(true);
    } else {
        alert("تاقیکردنەوە بۆ ئەم کتێبە هێشتا بەردەست نییە.\nExam not available for this book yet.");
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    if (!book.pdfUrl) {
        e.preventDefault();
        alert("فایلی PDF بۆ ئەم کتێبە بەردەست نییە لە ئێستادا.\nPDF file not available for this book yet.");
    }
  };

  const handleReadOnline = () => {
    if (book.pdfUrl) {
      setShowPdfViewer(true);
    } else {
      alert("فایلی PDF بۆ ئەم کتێبە بەردەست نییە لە ئێستادا.\nPDF file not available for this book yet.");
    }
  };

  const copyToClipboard = () => {
      navigator.clipboard.writeText(`${book.title} - ${window.location.href}`);
      setShowShareSuccess(true);
      setTimeout(() => setShowShareSuccess(false), 2000);
  };

  const handleShare = async () => {
    const shareData = {
      title: book.title,
      text: `Check out this book: ${book.title} by ${book.author}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        if (navigator.canShare && !navigator.canShare(shareData)) {
            // Data validation failed
            throw new Error("Cannot share this data");
        }
        await navigator.share(shareData);
      } catch (err) {
        console.warn('Share failed or cancelled, falling back to clipboard:', err);
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  // Exam Modal
  if (showExam && EXAMS[book.id]) {
      return (
          <ExamModal 
            exam={EXAMS[book.id]} 
            bookTitle={book.title}
            onClose={() => setShowExam(false)}
          />
      );
  }

  // PDF Viewer Overlay
  if (showPdfViewer) {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex flex-col">
        {/* Toolbar */}
        <div className="flex items-center justify-between p-4 bg-gray-900 text-white shadow-md">
          <h3 className="font-bold text-lg truncate flex-1">{book.title}</h3>
          <button 
            onClick={() => setShowPdfViewer(false)}
            className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        {/* PDF Frame */}
        <div className="flex-grow w-full h-full bg-gray-100">
           {book.pdfUrl ? (
             <iframe 
               src={book.pdfUrl} 
               className="w-full h-full border-0"
               title={book.title}
             />
           ) : (
             <div className="flex items-center justify-center h-full text-gray-500">
                PDF not found.
             </div>
           )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-5xl bg-background rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 end-4 p-2.5 bg-background/80 backdrop-blur rounded-full hover:bg-background text-text z-20 transition-colors shadow-sm"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row h-full overflow-hidden">
            {/* Image Side */}
            <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-card-bg shrink-0">
            <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden pointer-events-none"></div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-3/5 p-6 sm:p-8 overflow-y-auto custom-scrollbar flex flex-col">
                
                {/* Category */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full">
                        {book.category}
                    </span>
                </div>
                
                {/* Header: Title + Actions */}
                <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text leading-tight flex-1">
                        {book.title}
                    </h2>
                    
                    <div className="flex gap-2">
                        <button
                            onClick={handleShare}
                            className="p-3 rounded-full bg-accent/10 text-text-muted hover:text-primary hover:bg-accent/20 transition-all flex items-center justify-center relative"
                            title={t.book.share}
                        >
                            {showShareSuccess ? <Check size={24} className="text-green-500" /> : <Share2 size={24} />}
                            {showShareSuccess && (
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded whitespace-nowrap">
                                    {t.book.shareSuccess}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={() => toggleFavorite(book.id)}
                            className={`p-3 rounded-full transition-all duration-300 hover:scale-110 active:scale-90 flex-shrink-0 ${
                            isFav
                                ? 'bg-primary/10 text-primary shadow-sm'
                                : 'bg-accent/10 text-text-muted hover:text-primary hover:bg-accent/20'
                            }`}
                            title={isFav ? "Remove from favorites" : "Add to favorites"}
                        >
                            <Heart size={24} className={isFav ? "fill-current" : ""} />
                        </button>
                    </div>
                </div>
                
                <div className="flex items-center gap-2 text-base sm:text-lg text-text-muted font-medium mb-6">
                    <User size={20} />
                    <span>{book.author}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <div className="bg-card-bg p-3 sm:p-4 rounded-xl border border-accent/10">
                        <div className="flex items-center gap-2 text-accent mb-1">
                            <Calendar size={18} />
                            <span className="text-[10px] sm:text-xs font-bold uppercase">{t.book.publishedYear}</span>
                        </div>
                        <span className="text-base sm:text-lg font-semibold text-text">{book.year} AH</span>
                    </div>
                    <div className="bg-card-bg p-3 sm:p-4 rounded-xl border border-accent/10">
                        <div className="flex items-center gap-2 text-accent mb-1">
                            <Layers size={18} />
                            <span className="text-[10px] sm:text-xs font-bold uppercase">{t.book.pages}</span>
                        </div>
                        <span className="text-base sm:text-lg font-semibold text-text">{book.pages}</span>
                    </div>
                    <div className="bg-card-bg p-3 sm:p-4 rounded-xl border border-accent/10 col-span-2">
                        <div className="flex items-center gap-2 text-accent mb-1">
                            <Bookmark size={18} />
                            <span className="text-[10px] sm:text-xs font-bold uppercase">{t.book.publisher}</span>
                        </div>
                        <span className="text-base sm:text-lg font-semibold text-text">{book.publisher}</span>
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="text-lg sm:text-xl font-bold text-text mb-2 sm:mb-3">{t.book.details}</h3>
                    <p className="text-text-muted leading-relaxed text-base sm:text-lg">
                        {book.description}
                    </p>
                </div>

                {/* Main Actions */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto flex-wrap mb-8">
                    
                    {/* Read Online Button */}
                    <button
                        onClick={handleReadOnline}
                        className={`flex-1 py-3.5 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
                            book.pdfUrl 
                            ? 'bg-primary text-white hover:bg-secondary shadow-primary/30 hover:shadow-primary/50 cursor-pointer' 
                            : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                        }`}
                    >
                        <Eye size={22} />
                        {t.book.readOnline}
                    </button>
                    
                    {/* Download Button */}
                    <a 
                        href={book.pdfUrl || '#'} 
                        download={book.pdfUrl ? true : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleDownload}
                        className="flex-1 py-3.5 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 bg-card-bg text-text border border-accent/20 hover:bg-accent/10 transition-all"
                    >
                        <Download size={20} />
                        <span>{t.book.download}</span>
                    </a>

                    {/* Exam Button - Student Only */}
                    {book.isStudentBook && (
                    <button 
                        onClick={handleExamClick}
                        className="w-full sm:w-auto px-8 bg-accent text-white py-3.5 rounded-xl font-bold text-base sm:text-lg shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:scale-[1.02] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                    >
                        <ClipboardList size={20} />
                        {t.book.exam}
                    </button>
                    )}
                </div>

                {/* Related Books Section */}
                {relatedBooks.length > 0 && (
                    <div className="pt-8 border-t border-accent/10">
                        <h3 className="text-lg font-bold text-text mb-4">{t.book.relatedBooks}</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {relatedBooks.map((rb) => (
                                <div key={rb.id} className="group cursor-pointer" onClick={() => {
                                    onClose(); 
                                }}>
                                    <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2 shadow-sm border border-accent/10">
                                        <img src={rb.coverUrl} alt={rb.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                    </div>
                                    <p className="text-xs font-bold text-text truncate">{rb.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;