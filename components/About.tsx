import React from 'react';
import { Target, Eye, BookOpen, Search, Heart, Moon, Globe, Smartphone, Shield, Feather } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  const featuresIcons = [
    <BookOpen className="w-6 h-6" />,
    <Search className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Moon className="w-6 h-6" />,
    <Globe className="w-6 h-6" />,
    <Smartphone className="w-6 h-6" />
  ];

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden min-h-screen bg-background text-text transition-colors duration-300">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-5 bg-islamic-pattern pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="flex justify-center mb-6">
             <div className="p-3 bg-accent/10 rounded-full text-primary">
               <Feather size={32} />
             </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6 leading-tight">
            {t.aboutSection.title}
          </h1>
          <p className="text-xl text-text-muted leading-relaxed">
            {t.aboutSection.intro}
          </p>
          <div className="mt-8 flex justify-center">
             <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full opacity-50"></div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Mission */}
          <div className="bg-card-bg p-8 rounded-3xl shadow-sm border border-accent/10 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-primary transition-colors">
              {t.aboutSection.missionTitle}
            </h3>
            <p className="text-text-muted leading-relaxed text-lg">
              {t.aboutSection.missionText}
            </p>
          </div>

          {/* Vision */}
          <div className="bg-card-bg p-8 rounded-3xl shadow-sm border border-accent/10 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
              <Eye size={24} />
            </div>
            <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-primary transition-colors">
              {t.aboutSection.visionTitle}
            </h3>
            <p className="text-text-muted leading-relaxed text-lg">
              {t.aboutSection.visionText}
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
            <h2 className="text-3xl font-bold text-center text-primary mb-12">
               {t.aboutSection.featuresTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {t.aboutSection.featuresList.map((feature, index) => (
                    <div key={index} className="flex items-center gap-4 p-5 bg-background border border-accent/10 rounded-2xl hover:border-accent/30 transition-colors shadow-sm">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/5 flex items-center justify-center text-secondary">
                            {featuresIcons[index % featuresIcons.length]}
                        </div>
                        <span className="font-medium text-text text-lg">{feature}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Values Block */}
        <div className="bg-primary/5 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 opacity-5 text-primary transform translate-x-1/2 -translate-y-1/2">
                <Shield size={200} />
             </div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                <div className="inline-flex items-center justify-center p-3 bg-background rounded-full text-primary mb-6 shadow-sm">
                    <Shield size={28} />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-6">
                    {t.aboutSection.valuesTitle}
                </h2>
                <p className="text-xl text-text-muted leading-relaxed">
                    {t.aboutSection.valuesText}
                </p>
             </div>
        </div>

        {/* Simple Stats (Optional decoration) */}
        <div className="grid grid-cols-3 gap-4 mt-20 border-t border-accent/10 pt-12">
             <div className="text-center">
                 <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">5000+</div>
                 <div className="text-sm sm:text-base text-text-muted font-medium">Books</div>
             </div>
             <div className="text-center border-x border-accent/10">
                 <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">10+</div>
                 <div className="text-sm sm:text-base text-text-muted font-medium">Categories</div>
             </div>
             <div className="text-center">
                 <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">10k+</div>
                 <div className="text-sm sm:text-base text-text-muted font-medium">Readers</div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default About;