import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookList from './components/BookList';
import BookDetails from './components/BookDetails';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import StudentView from './components/StudentView';
import LoginModal from './components/LoginModal';
import { Book } from './types';

const MainLayout: React.FC = () => {
  const { language } = useLanguage();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [view, setView] = useState<'library' | 'favorites' | 'about' | 'contact' | 'student'>('library');
  const [currentLevelId, setCurrentLevelId] = useState<string | null>(null);

  const handleViewChange = (newView: 'library' | 'favorites' | 'about' | 'contact' | 'student', levelId?: string) => {
    setView(newView);
    if (levelId) {
        setCurrentLevelId(levelId);
    }
  };

  // Dynamic Font Class based on language
  const fontClass = language === 'ar' ? 'font-arabic' : 'font-vazirmatn';

  return (
    <div className={`min-h-screen flex flex-col bg-background text-text transition-colors duration-300 ${fontClass}`}>
      <Navbar currentView={view} onViewChange={handleViewChange} />
      
      <main className="flex-grow">
        {view === 'library' && <Hero onViewChange={handleViewChange} />}
        
        {(view === 'library' || view === 'favorites') && (
            <BookList 
              onBookSelect={setSelectedBook} 
              showFavoritesOnly={view === 'favorites'} 
            />
        )}
        
        {view === 'student' && (
            <StudentView 
                levelId={currentLevelId}
                onBookSelect={setSelectedBook}
            />
        )}

        {view === 'about' && <About />}
        {view === 'contact' && <Contact />}
      </main>

      <Footer onViewChange={handleViewChange} />
      
      {/* Modals */}
      {selectedBook && (
        <BookDetails 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
        />
      )}
      
      <LoginModal />
    </div>
  );
};

const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return <MainLayout />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;