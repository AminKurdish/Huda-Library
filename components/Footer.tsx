import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Github, Facebook, Send, MessageCircle } from 'lucide-react';

interface FooterProps {
  onViewChange: (view: 'library' | 'favorites' | 'about' | 'contact' | 'student') => void;
}

const Footer: React.FC<FooterProps> = ({ onViewChange }) => {
  const { t } = useLanguage();

  const handleLinkClick = (view: 'library' | 'favorites' | 'about' | 'contact', e: React.MouseEvent) => {
    e.preventDefault();
    onViewChange(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card-bg border-t border-accent/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Brand */}
            <div className="space-y-4">
                <div 
                    className="flex items-center gap-2 text-primary cursor-pointer"
                    onClick={(e) => handleLinkClick('library', e)}
                >
                    <BookOpen size={28} />
                    <span className="text-2xl font-bold">
                       KitabAlHuda
                    </span>
                </div>
                <p className="text-text-muted max-w-xs leading-relaxed">
                    {t.hero.subtitle}
                </p>
            </div>

            {/* Links */}
            <div>
                <h4 className="font-bold text-text text-lg mb-6">{t.footer.links}</h4>
                <ul className="space-y-3 text-text-muted">
                    <li>
                        <a href="#" onClick={(e) => handleLinkClick('library', e)} className="hover:text-primary transition-colors flex items-center gap-2">
                            {t.nav.home}
                        </a>
                    </li>
                    <li>
                        <a href="#" onClick={(e) => handleLinkClick('library', e)} className="hover:text-primary transition-colors flex items-center gap-2">
                            {t.nav.library}
                        </a>
                    </li>
                    <li>
                        <a href="#about" onClick={(e) => handleLinkClick('about', e)} className="hover:text-primary transition-colors flex items-center gap-2">
                            {t.nav.about}
                        </a>
                    </li>
                    <li>
                        <a href="#contact" onClick={(e) => handleLinkClick('contact', e)} className="hover:text-primary transition-colors flex items-center gap-2">
                            {t.nav.contact}
                        </a>
                    </li>
                </ul>
            </div>

            {/* Social */}
            <div>
                <h4 className="font-bold text-text text-lg mb-6">{t.nav.contact}</h4>
                <div className="flex flex-wrap gap-3">
                    <a href="https://www.facebook.com/share/16us14JKgR/" className="p-3 bg-background rounded-full text-blue-600 hover:text-white hover:bg-blue-600 transition-all shadow-sm hover:scale-110" aria-label="Facebook">
                        <Facebook size={20} />
                    </a>
                    <a href="https://wa.me/9647826052788?text=Hello%20from%20my%20website" className="p-3 bg-background rounded-full text-green-600 hover:text-white hover:bg-green-600 transition-all shadow-sm hover:scale-110" aria-label="WhatsApp">
                        <MessageCircle size={20} />
                    </a>
                    <a href="https://t.me/D4RK_IT?text=Hello%20from%20my%20website" className="p-3 bg-background rounded-full text-cyan-600 hover:text-white hover:bg-cyan-600 transition-all shadow-sm hover:scale-110" aria-label="Telegram">
                        <Send size={20} />
                    </a>
                    <a href="https://github.com/AminKurdish" className="p-3 bg-background rounded-full text-gray-700 dark:text-gray-300 hover:text-white hover:bg-gray-800 dark:hover:bg-white dark:hover:text-black transition-all shadow-sm hover:scale-110" aria-label="GitHub">
                        <Github size={20} />
                    </a>
                </div>
            </div>
        </div>

        <div className="border-t border-accent/10 pt-8 text-center text-text-muted text-sm flex flex-col sm:flex-row justify-center items-center gap-2">
            <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;