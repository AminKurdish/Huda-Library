import React from 'react';
import { X, Lock, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const LoginModal: React.FC = () => {
  const { t } = useLanguage();
  const { isLoginModalOpen, closeLoginModal, login, isLoading } = useAuth();

  if (!isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeLoginModal}
      ></div>
      
      <div className="relative w-full max-w-md bg-background rounded-3xl shadow-2xl border border-accent/20 overflow-hidden animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={closeLoginModal}
          className="absolute top-4 end-4 p-2 rounded-full hover:bg-accent/10 text-text-muted transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8 text-center">
            {/* Icon */}
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-6">
                <Lock size={32} />
            </div>

            <h2 className="text-2xl font-bold text-text mb-2">{t.auth.loginTitle}</h2>
            <p className="text-text-muted mb-8 text-sm leading-relaxed">
                {t.auth.loginSubtitle}
            </p>

            <div className="space-y-4">
                {/* Google Button */}
                <button
                    onClick={() => login('google')}
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-3 bg-white dark:bg-card-bg text-text shadow-sm relative overflow-hidden"
                >
                    {isLoading ? (
                        <Loader2 size={24} className="animate-spin text-accent" />
                    ) : (
                        <>
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                            <span className="font-bold">{t.auth.continueWithGoogle}</span>
                        </>
                    )}
                </button>

                {/* Facebook Button */}
                <button
                    onClick={() => login('facebook')}
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl bg-[#1877F2] hover:bg-[#166fe5] text-white transition-all flex items-center justify-center gap-3 shadow-sm shadow-blue-500/20"
                >
                     {isLoading ? (
                        <Loader2 size={24} className="animate-spin text-white" />
                    ) : (
                        <>
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.603-2.797 2.87v1.12h5.306l-1 3.667h-4.306v7.98H9.101Z" />
                            </svg>
                            <span className="font-bold">{t.auth.continueWithFacebook}</span>
                        </>
                    )}
                </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-accent/10">
                <p className="text-xs text-text-muted">
                    By continuing, you agree to KitabAlHuda's Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;