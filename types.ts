
export type Language = 'ar' | 'ku';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'facebook';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  year: number;
  coverUrl: string;
  description: string;
  pages: number;
  publisher: string;
  isStudentBook?: boolean; // New flag to identify student books
  pdfUrl?: string; // URL for the PDF file (local or remote)
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of the correct answer (0-3)
}

export interface Exam {
  bookId: string;
  questions: Question[];
  passingScore: number; // Percentage needed to pass (e.g., 60)
}

export interface StudentLevel {
  id: string;
  title: string;
  books: Book[];
}

export interface Translations {
  nav: {
    home: string;
    library: string;
    student: string;
    favorites: string;
    about: string;
    contact: string;
    login: string; // New
    logout: string; // New
    profile: string; // New
  };
  auth: { // New Section
    loginTitle: string;
    loginSubtitle: string;
    continueWithGoogle: string;
    continueWithFacebook: string;
    loginRequiredTitle: string;
    loginRequiredText: string;
    cancel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  filters: {
    searchPlaceholder: string;
    allCategories: string;
    filterByAuthor: string;
  };
  book: {
    pages: string;
    readNow: string;
    readOnline: string; // New
    download: string;
    exam: string;
    startExam: string;
    details: string;
    publisher: string;
    publishedYear: string;
    lockedTooltip: string;
    share: string; // New
    shareSuccess: string; // New
    relatedBooks: string; // New
  };
  exam: { // New Exam Section
    title: string;
    question: string;
    of: string;
    next: string;
    finish: string;
    results: string;
    score: string;
    passed: string;
    failed: string;
    retry: string;
    close: string;
    correct: string;
    wrong: string;
    startMessage: string;
    questionsCount: string;
  };
  favorites: {
    title: string;
    empty: string;
  };
  student: {
    levelTitle: string;
    selectLevel: string;
  };
  aboutSection: {
    title: string;
    intro: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    featuresTitle: string;
    featuresList: string[];
    valuesTitle: string;
    valuesText: string;
  };
  contactSection: {
    title: string;
    subtitle: string;
    formTitle: string;
    socialTitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    sendButton: string;
    sentButton: string;
    successMessage: string;
    placeholders: {
      name: string;
      email: string;
      message: string;
    }
  };
  footer: {
    rights: string;
    links: string;
  };
  common: {
    loading: string;
    noResults: string;
  };
}

export interface LocaleData {
  ar: Translations;
  ku: Translations;
}