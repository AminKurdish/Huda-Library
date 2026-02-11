import React, { useState } from 'react';
import { Mail, MessageSquare, User, Send, Check, Facebook, Github, MessageCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    try {
      // Using FormSubmit.co for backend-less email sending
      const response = await fetch("https://formsubmit.co/ajax/aaminshaqlawa@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `New Message from ${formData.name}`,
            _template: "table"
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        // Reset the "Sent" status after 5 seconds to allow sending another message
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in-up">
        <div className="flex justify-center mb-6">
           <div className="p-3 bg-primary/10 rounded-full text-primary">
             <Mail size={32} />
           </div>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4 leading-tight">
          {t.contactSection.title}
        </h1>
        <p className="text-xl text-text-muted">
          {t.contactSection.subtitle}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Contact Form */}
        <div className="bg-card-bg p-8 rounded-3xl shadow-sm border border-accent/10 animate-fade-in delay-100">
          <h2 className="text-2xl font-bold text-text mb-8 flex items-center gap-2">
            <MessageSquare size={24} className="text-accent" />
            {t.contactSection.formTitle}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-text mb-2">
                {t.contactSection.nameLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none text-text-muted/50">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.contactSection.placeholders.name}
                  className="block w-full ps-10 p-3 bg-background border border-accent/20 rounded-xl text-text focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none transition-all"
                  disabled={isSending || submitted}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-text mb-2">
                {t.contactSection.emailLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none text-text-muted/50">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.contactSection.placeholders.email}
                  className="block w-full ps-10 p-3 bg-background border border-accent/20 rounded-xl text-text focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none transition-all"
                  disabled={isSending || submitted}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold text-text mb-2">
                {t.contactSection.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={t.contactSection.placeholders.message}
                className="block w-full p-4 bg-background border border-accent/20 rounded-xl text-text focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none transition-all resize-none"
                disabled={isSending || submitted}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSending || submitted}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group ${
                submitted 
                    ? 'bg-green-600 text-white shadow-green-600/30 cursor-default'
                    : isSending 
                        ? 'bg-primary/70 text-white cursor-wait' 
                        : 'bg-primary text-white shadow-primary/30 hover:bg-secondary hover:scale-[1.02]'
              }`}
            >
              {isSending ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                  </>
              ) : submitted ? (
                  <>
                    <Check size={20} />
                    {t.contactSection.sentButton}
                  </>
              ) : (
                  <>
                    <Send size={20} className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    {t.contactSection.sendButton}
                  </>
              )}
            </button>
          </form>
        </div>

        {/* Social Info Side */}
        <div className="space-y-8 animate-fade-in delay-200">
           {/* Info Card */}
           <div className="bg-gradient-to-br from-primary/10 to-transparent p-8 rounded-3xl border border-primary/10">
              <h3 className="text-2xl font-bold text-primary mb-4">{t.contactSection.socialTitle}</h3>
              <p className="text-text-muted leading-relaxed mb-8">
                 {t.aboutSection.missionText}
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                 {/* Facebook */}
                 <a href="https://www.facebook.com/share/16us14JKgR/" className="flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-blue-500/5 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Facebook size={24} />
                    </div>
                    <div className="group-hover:scale-105 transition-transform duration-300 origin-left rtl:origin-right">
                        <span className="block font-bold text-text">Facebook</span>
                        <span className="text-sm text-text-muted">Follow us on Facebook</span>
                    </div>
                 </a>
                 

                 {/* WhatsApp */}
                 <a href="https://wa.me/9647826052788?text=Hello%20from%20my%20Library" className="flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-green-500/5 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <MessageCircle size={24} />
                    </div>
                    <div className="group-hover:scale-105 transition-transform duration-300 origin-left rtl:origin-right">
                        <span className="block font-bold text-text">WhatsApp</span>
                        <span className="text-sm text-text-muted">Chat with us</span>
                    </div>
                 </a>

                 {/* Telegram */}
                 <a href="https://t.me/D4RK_IT?text=Hello%20from%20my%20Library" className="flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-cyan-500/10 text-cyan-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Send size={24} />
                    </div>
                    <div className="group-hover:scale-105 transition-transform duration-300 origin-left rtl:origin-right">
                        <span className="block font-bold text-text">Telegram</span>
                        <span className="text-sm text-text-muted">Join our channel</span>
                    </div>
                 </a>

                 {/* GitHub */}
                 <a href="https://github.com/AminKurdish" className="flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-gray-500/5 hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-gray-500/10 text-gray-700 dark:text-gray-300 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Github size={24} />
                    </div>
                    <div className="group-hover:scale-105 transition-transform duration-300 origin-left rtl:origin-right">
                        <span className="block font-bold text-text">GitHub</span>
                        <span className="text-sm text-text-muted">View Source Code</span>
                    </div>
                 </a>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;