import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Menu, X, BookOpen, Globe, Heart, Home, Info, MessageCircle, ChevronDown, GraduationCap, LogIn, User as UserIcon, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { STUDENT_LEVELS } from '../constants';

interface NavbarProps {
  currentView: 'library' | 'favorites' | 'about' | 'contact' | 'student';
  onViewChange: (view: 'library' | 'favorites' | 'about' | 'contact' | 'student', levelId?: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { user, openLoginModal, logout } = useAuth(); // Auth Hooks

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Dropdown States
  const [isDesktopStudentOpen, setIsDesktopStudentOpen] = useState(false);
  const [isDesktopContactOpen, setIsDesktopContactOpen] = useState(false); // Contact Dropdown State
  const [isMobileStudentOpen, setIsMobileStudentOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false); 
  
  const studentDropdownRef = useRef<HTMLDivElement>(null);
  const contactDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (studentDropdownRef.current && !studentDropdownRef.current.contains(event.target as Node)) {
        setIsDesktopStudentOpen(false);
      }
      if (contactDropdownRef.current && !contactDropdownRef.current.contains(event.target as Node)) {
        setIsDesktopContactOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (view: 'library' | 'favorites' | 'about' | 'contact' | 'student', e: React.MouseEvent) => {
    e.preventDefault();
    onViewChange(view);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStudentLevelClick = (levelId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); 
    setIsDesktopStudentOpen(false);
    setIsMobileStudentOpen(false);
    setIsMenuOpen(false);
    onViewChange('student', levelId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/95 border-b border-accent/20 transition-colors duration-300 supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
            onClick={(e) => handleNavClick('library', e as any)}
          >
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
               <BookOpen size={24} />
            </div>
            <span className="text-2xl font-bold text-primary tracking-wide">
              {language === 'ar' ? 'مكتبة الهدى' : 'کتێبخانەی هودا'}
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 space-x-reverse">
            <a 
              href="#" 
              onClick={(e) => handleNavClick('library', e)}
              className={`text-base lg:text-lg font-medium transition-colors flex items-center gap-2 relative py-2 me-6 ${
                currentView === 'library' ? 'text-primary' : 'text-text hover:text-primary'
              }`}
            >
              <Home size={18} className={currentView === 'library' ? 'stroke-current' : ''} />
              {t.nav.home}
              {currentView === 'library' && (
                <span className="absolute bottom-0 right-0 w-full h-0.5 bg-primary rounded-full animate-fade-in" />
              )}
            </a>

            {/* Student Dropdown (Desktop) */}
            <div className="relative group" ref={studentDropdownRef}>
              <button 
                onClick={() => setIsDesktopStudentOpen(!isDesktopStudentOpen)}
                className={`text-base lg:text-lg font-medium transition-colors flex items-center gap-2 relative py-2 outline-none ${
                  currentView === 'student' ? 'text-primary' : 'text-text hover:text-primary'
                }`}
              >
                <GraduationCap size={20} className={currentView === 'student' ? 'stroke-current' : ''} />
                {t.nav.student}
                <ChevronDown size={16} className={`transition-transform duration-200 ${isDesktopStudentOpen ? 'rotate-180' : ''}`} />
                {currentView === 'student' && (
                    <span className="absolute bottom-0 right-0 w-full h-0.5 bg-primary rounded-full animate-fade-in" />
                )}
              </button>

              {/* Desktop Dropdown Menu */}
              {isDesktopStudentOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-card-bg rounded-xl shadow-xl border border-accent/10 py-2 animate-fade-in z-50 overflow-hidden">
                    {STUDENT_LEVELS.map((level) => (
                        <a 
                            key={level.id}
                            href="#"
                            onClick={(e) => handleStudentLevelClick(level.id, e)}
                            className="block px-4 py-3 text-text hover:bg-primary/10 hover:text-primary transition-colors text-base font-medium text-right border-b border-accent/5 last:border-0"
                        >
                            {language === 'ar' ? `المستوى ${level.title}` : `ئاستی ${level.title}`}
                        </a>
                    ))}
                </div>
              )}
            </div>
            
            <a 
              href="#" 
              onClick={(e) => handleNavClick('favorites', e)}
              className={`text-base lg:text-lg font-medium transition-colors flex items-center gap-2 relative py-2 ${
                currentView === 'favorites' ? 'text-primary' : 'text-text hover:text-primary'
              }`}
            >
              <Heart size={18} className={currentView === 'favorites' ? 'fill-current' : ''} />
              {t.nav.favorites}
              {currentView === 'favorites' && (
                <span className="absolute bottom-0 right-0 w-full h-0.5 bg-primary rounded-full animate-fade-in" />
              )}
            </a>

            {/* Contact Dropdown (Includes About) */}
            <div className="relative group" ref={contactDropdownRef}>
              <button 
                onClick={() => setIsDesktopContactOpen(!isDesktopContactOpen)}
                className={`text-base lg:text-lg font-medium transition-colors flex items-center gap-2 relative py-2 outline-none ${
                  currentView === 'contact' || currentView === 'about' ? 'text-primary' : 'text-text hover:text-primary'
                }`}
              >
                <MessageCircle size={18} className={currentView === 'contact' || currentView === 'about' ? 'stroke-current' : ''} />
                {t.nav.contact}
                <ChevronDown size={16} className={`transition-transform duration-200 ${isDesktopContactOpen ? 'rotate-180' : ''}`} />
                {(currentView === 'contact' || currentView === 'about') && (
                    <span className="absolute bottom-0 right-0 w-full h-0.5 bg-primary rounded-full animate-fade-in" />
                )}
              </button>

              {isDesktopContactOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-card-bg rounded-xl shadow-xl border border-accent/10 py-2 animate-fade-in z-50 overflow-hidden">
                    <a 
                        href="#contact"
                        onClick={(e) => {
                            handleNavClick('contact', e);
                            setIsDesktopContactOpen(false);
                        }}
                        className={`block px-4 py-3 text-text hover:bg-primary/10 hover:text-primary transition-colors text-base font-medium text-right border-b border-accent/5 flex items-center gap-2 ${currentView === 'contact' ? 'text-primary bg-primary/5' : ''}`}
                    >
                        <MessageCircle size={16} />
                        {t.nav.contact}
                    </a>
                    <a 
                        href="#about"
                        onClick={(e) => {
                            handleNavClick('about', e);
                            setIsDesktopContactOpen(false);
                        }}
                        className={`block px-4 py-3 text-text hover:bg-primary/10 hover:text-primary transition-colors text-base font-medium text-right border-b border-accent/5 last:border-0 flex items-center gap-2 ${currentView === 'about' ? 'text-primary bg-primary/5' : ''}`}
                    >
                        <Info size={16} />
                        {t.nav.about}
                    </a>
                </div>
              )}
            </div>

            <div className="h-6 w-px bg-accent/30 mx-2 lg:mx-4" />
            
            {/* Controls */}
            <div className="flex items-center gap-2 lg:gap-3">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full hover:bg-accent/10 text-text transition-colors border border-transparent hover:border-accent/10"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              <button
                onClick={() => setLanguage(language === 'ar' ? 'ku' : 'ar')}
                className="flex items-center gap-2 px-3 py-2 rounded-full border border-accent/30 hover:bg-accent/10 text-text transition-all text-sm font-bold active:scale-95"
              >
                <Globe size={16} />
                <span className="hidden lg:inline">{language === 'ar' ? 'كوردي' : 'عربي'}</span>
                <span className="lg:hidden">{language === 'ar' ? 'KU' : 'AR'}</span>
              </button>

              {/* Login / Profile Section */}
              {user ? (
                 <div className="relative" ref={profileDropdownRef}>
                    <button 
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-2 ps-2 pe-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all"
                    >
                        <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-8 h-8 rounded-full object-cover border border-primary/30"
                        />
                        <span className="font-bold text-sm max-w-[100px] truncate hidden xl:block">{user.name}</span>
                        <ChevronDown size={14} />
                    </button>

                     {isProfileOpen && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-card-bg rounded-xl shadow-xl border border-accent/10 py-1 animate-fade-in z-50 overflow-hidden">
                             <div className="px-4 py-3 border-b border-accent/5">
                                 <p className="text-xs text-text-muted">{t.nav.profile}</p>
                                 <p className="font-bold text-text truncate">{user.email}</p>
                             </div>
                             <button 
                                onClick={logout}
                                className="w-full text-start px-4 py-3 text-red-500 hover:bg-red-500/10 transition-colors text-sm font-bold flex items-center gap-2"
                             >
                                <LogOut size={16} />
                                {t.nav.logout}
                             </button>
                        </div>
                    )}
                 </div>
              ) : (
                <button
                    onClick={openLoginModal}
                    className="flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:bg-secondary hover:scale-105 transition-all text-sm"
                >
                    <LogIn size={16} />
                    <span className="hidden lg:inline">{t.nav.login}</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
             <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-accent/10 text-text transition-colors"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
             </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-text hover:bg-accent/10 focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-accent/20 animate-menu-open shadow-xl origin-top h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-2">
            
            {/* Mobile User Section */}
            {user ? (
                <div className="bg-primary/5 rounded-xl p-4 mb-4 flex items-center gap-4 border border-primary/10">
                     <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full border border-primary/30" />
                     <div className="flex-1">
                         <p className="font-bold text-text">{user.name}</p>
                         <p className="text-xs text-text-muted">{user.email}</p>
                     </div>
                     <button onClick={logout} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg">
                         <LogOut size={20} />
                     </button>
                </div>
            ) : (
                <button
                    onClick={() => {
                        setIsMenuOpen(false);
                        openLoginModal();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 mb-4 rounded-xl bg-primary text-white font-bold shadow-md"
                >
                    <LogIn size={20} />
                    <span>{t.nav.login}</span>
                </button>
            )}

            <a 
                href="#" 
                onClick={(e) => handleNavClick('library', e)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors flex items-center gap-3 ${
                    currentView === 'library' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text hover:bg-accent/5'
                }`}
            >
                <Home size={20} className={currentView === 'library' ? 'stroke-current' : ''} />
                {t.nav.home}
            </a>

            {/* Mobile Student Section */}
            <div className="bg-card-bg/50 rounded-xl overflow-hidden">
                <button
                    onClick={() => setIsMobileStudentOpen(!isMobileStudentOpen)}
                    className={`w-full px-4 py-3 text-base font-bold transition-colors flex items-center justify-between gap-3 ${
                        currentView === 'student' ? 'text-primary' : 'text-text'
                    }`}
                >
                    <div className="flex items-center gap-3">
                        <GraduationCap size={20} className={currentView === 'student' ? 'stroke-current' : ''} />
                        {t.nav.student}
                    </div>
                    <ChevronDown size={16} className={`transition-transform duration-200 ${isMobileStudentOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isMobileStudentOpen && (
                    <div className="bg-background/50 border-t border-accent/5">
                        {STUDENT_LEVELS.map((level) => (
                            <a
                                key={level.id}
                                href="#"
                                onClick={(e) => handleStudentLevelClick(level.id, e)}
                                className="block px-8 py-3 text-sm text-text-muted hover:text-primary hover:bg-accent/5 transition-colors border-b border-accent/5 last:border-0"
                            >
                                {language === 'ar' ? `المستوى ${level.title}` : `ئاستی ${level.title}`}
                            </a>
                        ))}
                    </div>
                )}
            </div>
            
            <a 
                href="#" 
                onClick={(e) => handleNavClick('favorites', e)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors flex items-center gap-3 ${
                    currentView === 'favorites' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text hover:bg-accent/5'
                }`}
            >
                <Heart size={20} className={currentView === 'favorites' ? 'fill-current' : ''} />
                {t.nav.favorites}
            </a>
            
            <a 
                href="#about"
                onClick={(e) => handleNavClick('about', e)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors flex items-center gap-3 ${
                    currentView === 'about' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text hover:bg-accent/5'
                }`}
            >
                <Info size={20} className={currentView === 'about' ? 'stroke-current' : ''} />
                {t.nav.about}
            </a>
            
            <a 
                href="#contact"
                onClick={(e) => handleNavClick('contact', e)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors flex items-center gap-3 ${
                    currentView === 'contact' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text hover:bg-accent/5'
                }`}
            >
                <MessageCircle size={20} className={currentView === 'contact' ? 'stroke-current' : ''} />
                {t.nav.contact}
            </a>
            
            <div className="border-t border-accent/10 my-2 pt-2"></div>
            
            <button
                onClick={() => {
                  setLanguage(language === 'ar' ? 'ku' : 'ar');
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center px-4 py-3 text-text hover:text-primary font-bold hover:bg-accent/5 rounded-xl transition-colors"
              >
                <Globe size={20} className="me-3" />
                {language === 'ar' ? 'بیگۆڕە بۆ زمانی کوردی' : 'التبديل للعربية'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;