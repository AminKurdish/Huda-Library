
import { Book, Exam, LocaleData, StudentLevel } from './types';

export const LOCALES: LocaleData = {
  ar: {
    nav: {
      home: 'الرئيسية',
      library: 'المكتبة',
      student: 'طالب العلم',
      favorites: 'المفضلة',
      about: 'عن المكتبة',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      logout: 'تسجيل الخروج',
      profile: 'حسابي',
    },
    auth: {
      loginTitle: 'تسجيل الدخول',
      loginSubtitle: 'يرجى تسجيل الدخول للمتابعة والاستفادة من كافة الميزات',
      continueWithGoogle: 'المتابعة باستخدام Google',
      continueWithFacebook: 'المتابعة باستخدام Facebook',
      loginRequiredTitle: 'ميزة للأعضاء فقط',
      loginRequiredText: 'يجب عليك تسجيل الدخول لإضافة الكتب إلى المفضلة.',
      cancel: 'إلغاء',
    },
    hero: {
      title: 'أهلاً بكم في مكتبة هدى',
      subtitle: 'استكشف آلاف الكتب في الفقه، التفسير، التاريخ، والعقيدة بتصميم عصري وأنيق.',
      cta: 'تواصل معنا',
    },
    filters: {
      searchPlaceholder: 'ابحث عن كتاب، مؤلف، أو موضوع...',
      allCategories: 'جميع التصنيفات',
      filterByAuthor: 'تصفية حسب المؤلف',
    },
    book: {
      pages: 'صفحة',
      readNow: 'اقرأ الآن',
      readOnline: 'قراءة مباشرة',
      download: 'تحميل الكتاب',
      exam: 'الاختبار',
      startExam: 'ابدأ الاختبار',
      details: 'التفاصيل',
      publisher: 'الناشر',
      publishedYear: 'سنة النشر',
      lockedTooltip: 'أضف الكتاب للمفضلة لتتمكن من القراءة',
      share: 'مشاركة',
      shareSuccess: 'تم نسخ الرابط!',
      relatedBooks: 'كتب ذات صلة',
    },
    exam: {
      title: 'اختبار الكتاب',
      question: 'سؤال',
      of: 'من',
      next: 'التالي',
      finish: 'إنهاء الاختبار',
      results: 'النتيجة النهائية',
      score: 'درجتك',
      passed: 'ناجح - ما شاء الله',
      failed: 'لم تنجح - حاول مرة أخرى',
      retry: 'إعادة الاختبار',
      close: 'إغلاق',
      correct: 'إجابة صحيحة',
      wrong: 'إجابة خاطئة',
      startMessage: 'هل أنت مستعد لبدء الاختبار؟',
      questionsCount: 'عدد الأسئلة',
    },
    favorites: {
      title: 'كتبي المفضلة',
      empty: 'لم تقم بإضافة أي كتب للمفضلة بعد.',
    },
    student: {
      levelTitle: 'المستوى',
      selectLevel: 'اختر المستوى الدراسي',
    },
    aboutSection: {
      title: 'عن المكتبة',
      intro: 'مكتبتنا هي بوابة للمعرفة الإسلامية الحديثة، وهدفنا تسهيل وصول القراء إلى الكتب الشرعية في الفقه والتفسير والحديث والعقيدة بأسلوب جميل وسلس.',
      missionTitle: 'رسالتنا',
      missionText: 'نسعى إلى نشر المعرفة الصحيحة والموثوقة، وتحويل القراءة إلى تجربة هادئة وعصرية، وتنظيم الكتب بطريقة تسهّل البحث والوصول إليها.',
      visionTitle: 'رؤيتنا',
      visionText: 'رؤيتنا إنشاء مكتبة رقمية موثوقة تساعد القراء على التعلم بهدوء، والبحث بسهولة، والاقتراب أكثر من المعرفة الشرعية.',
      featuresTitle: 'مميزات المكتبة',
      featuresList: [
        'كتب شرعية في الفقه والحديث والتفسير والعقيدة',
        'بحث متقدم مع فلاتر',
        'إضافة الكتب إلى المفضلة',
        'الوضع الليلي والنهاري',
        'تبديل اللغة بين العربية والكردية',
        'تصميم متجاوب لجميع الأجهزة'
      ],
      valuesTitle: 'قيمنا',
      valuesText: 'نؤمن أن الكتاب هو أفضل وسيلة للتطوير وبناء الفكر، وأن المعرفة يجب أن تُقدَّم للقراء بأسلوب منظم وموثوق ومريح.',
    },
    contactSection: {
      title: 'تواصل معنا',
      subtitle: 'نسعد باستقبال استفساراتكم واقتراحاتكم في أي وقت.',
      formTitle: 'أرسل لنا رسالة',
      socialTitle: 'تابعنا على مواقع التواصل',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      messageLabel: 'نص الرسالة',
      sendButton: 'إرسال الرسالة',
      sentButton: 'تم الإرسال',
      successMessage: 'تم إرسال رسالتك بنجاح.',
      placeholders: {
        name: 'أدخل اسمك هنا',
        email: 'example@gmail.com',
        message: 'اكتب رسالتك هنا...'
      }
    },
    footer: {
      rights: '© 2026 المكتبة الإسلامية. جميع الحقوق محفوظة.',
      links: 'روابط مفيدة',
    },
    common: {
      loading: 'جاري التحميل...',
      noResults: 'لم يتم العثور على نتائج.',
    },
  },
  ku: {
    nav: {
      home: 'سەرەکی',
      library: 'کتێبخانە',
      student: 'خوێندکار',
      favorites: 'دڵخوازەکان',
      about: 'دەربارە',
      contact: 'پەیوەندی',
      login: 'چوونەژوورەوە',
      logout: 'چوونەدەرەوە',
      profile: 'هەژمارەکەم',
    },
    auth: {
      loginTitle: 'چوونەژوورەوە',
      loginSubtitle: 'تکایە بچۆرە ژوورەوە بۆ ئەوەی بتوانیت کتێبەکان زیاد بکەیت بۆ لیستی دڵخوازەکان',
      continueWithGoogle: 'بەردەوام بە بە Google',
      continueWithFacebook: 'بەردەوام بە بە Facebook',
      loginRequiredTitle: 'پێویستی بە هەژمار هەیە',
      loginRequiredText: 'بۆ ئەوەی ئەم کتێبە بکەیتە دڵخواز، پێویستە سەرەتا بچیتە ژوورەوە.',
      cancel: 'پاشگەزبوونەوە',
    },
    hero: {
      title: 'بەخێربێن بۆ کتێبخانەی هودا',
      subtitle: 'شوێنێک تایبەت بە کتێبە شەرعییەکان',
      cta: 'پەیوەندی',
    },
    filters: {
      searchPlaceholder: 'گەڕان بۆ کتێب، نووسەر، یان بابەت...',
      allCategories: 'هەموو بەشەکان',
      filterByAuthor: 'فیلتەرکردن بەپێی نووسەر',
    },
    book: {
      pages: 'لاپەڕە',
      readNow: 'خوێندنەوە',
      readOnline: 'خوێندنەوەی ئۆنلاین',
      download: 'داگرتنی کتێب',
      exam: 'تاقیکردنەوە',
      startExam: 'دەستپێکردنی تاقیکردنەوە',
      details: 'وردەکاری',
      publisher: 'بڵاوکار',
      publishedYear: 'ساڵی بڵاوکردنەوە',
      lockedTooltip: 'بۆ خوێندنەوە کتێبەکە زیاد بکە بۆ دڵخوازەکان',
      share: 'بڵاوکردنەوە',
      shareSuccess: 'بەستەر کۆپی کرا',
      relatedBooks: 'کتێبی هاوشێوە',
    },
    exam: {
      title: 'تاقیکردنەوەی کتێب',
      question: 'پرسیاری',
      of: 'لە',
      next: 'دواتر',
      finish: 'تەواوکردن',
      results: 'ئەنجامی کۆتایی',
      score: 'نمرەکەت',
      passed: 'دەرچوویت - ما شاء الله',
      failed: 'دەرنەچوویت - دووبارە هەوڵبدەرەوە',
      retry: 'دووبارەکردنەوە',
      close: 'داخستن',
      correct: 'وەڵامی ڕاست',
      wrong: 'وەڵامی هەڵە',
      startMessage: 'ئامادەیت بۆ دەستپێکردنی تاقیکردنەوە؟',
      questionsCount: 'ژمارەی پرسیار',
    },
    favorites: {
      title: 'کتێبە دڵخوازەکانم',
      empty: 'هیچ کتێبێک لە لیستەکەدا نییە.',
    },
    student: {
      levelTitle: 'ئاستی',
      selectLevel: 'ئاستی خوێندن هەڵبژێرە',
    },
    aboutSection: {
      title: 'دەربارەی کتێبخانە',
      intro: 'کتێبخانەی ئێمە دروازەیەکە بۆ زانیاری ئیسلامی سەردەمی. ئامانجمان ئەوەیە کە خوێنەران بە شێوەیەکی ئاسان و جوان بگەنە کتێبە شەرعییەکان لە فقه، تفسیر، حدیث و عەقیدە.',
      missionTitle: 'ئامانجمان',
      missionText: 'ئێمە هەوڵ دەدەین زانیاری ڕاست و متمانەپێکراو بڵاوبکەینەوە، خوێندنەوە بکەینە ئەزموونێکی ئارام و سەردەمی، و کتێبەکان بە ڕێکخراوی و گەڕانی ئاسان پیشان بدەین.',
      visionTitle: 'دیدگامان',
      visionText: 'بینینەکەمان درووستکردنی کتێبخانەیەکی دیجیتاڵی باوەڕپێکراوە کە خوێنەران بتوانن بە ئارامی فێربن، بگەڕێن و نزیکتر بن لە زانیاری شەرعی.',
      featuresTitle: 'تایبەتمەندییەکان',
      featuresList: [
        'کتێبە شەرعییەکان لە فقه، حدیث، تفسیر و عەقیدە',
        'گەڕانی زیرەک و فلتەرکردن',
        'دڵخوازکردنی کتێبەکان',
        'دارک و لایت مۆد',
        'گۆڕینی زمان (عربي / کوردی)',
        'دیزاینی ڕێسپۆنسڤ بۆ مۆبایل'
      ],
      valuesTitle: 'بەهاکانمان',
      valuesText: 'ئێمە باوەڕمان وایە کتێب باشترین ڕێگایە بۆ گەشەپێدان و ڕووناکبوونی بیر، و پێویستە زانیاری بە شێوەیەکی پاک، ڕێکخراو و متمانەپێکراو بگەیەنرێت بە خوێنەران.',
    },
    contactSection: {
      title: 'پەیوەندیمان پێوە بکە',
      subtitle: 'خۆشحاڵ دەبین بە وەرگرتنی پێشنیار و پرسیارەکانتان لە هەموو کاتێکدا.',
      formTitle: 'نامەیەکمان بۆ بنێرە',
      socialTitle: 'لە سۆشیال میدیاوە لەگەڵمان بن',
      nameLabel: 'ناوی تەواو',
      emailLabel: 'ئیمەیڵ',
      messageLabel: 'ناوەڕۆکی نامە',
      sendButton: 'ناردنی نامە',
      sentButton: 'نێردرا',
      successMessage: 'نامەکەت بە سەرکەوتوویی نێردرا.',
      placeholders: {
        name: 'ناوەکەت لێرە بنووسە',
        email: 'example@gmail.com',
        message: 'نامەکەت لێرە بنووسە...'
      }
    },
    footer: {
      rights: '© 2026 کتێبخانەی ئیسلامی. هەموو مافەکان پارێزراون.',
      links: 'بەستەرە بەسوودەکان',
    },
    common: {
      loading: 'بارکردن...',
      noResults: 'هیچ ئەنجامێک نەدۆزرایەوە.',
    },
  },
};

export const BOOKS: Book[] = [
  {
    'id': '1',
    'title': 'الداء والدواء',
    'author': 'ابن القيم الجوزية',
    'category': 'Seerah',
    'year': 1373,
    'coverUrl': 'image/dawadawa.png',
    'description': 'كتاب تفسير القرآن العظيم المشهور بتفسير ابن كثير.',
    'pages': 751,
    'publisher': 'دار ابن الجوزي',
    'pdfUrl': 'books/dawadawa.pdf'
  },
  {
    id: '2',
    title: 'رياض الصالحين',
    author: 'النووي',
    category: 'Hadith',
    year: 1277,
    coverUrl: 'https://picsum.photos/300/450?random=2',
    description: 'كتاب يجمع الأحاديث الصحيحة، مبوبة على أبواب العقيدة والعبادات والمعاملات.',
    pages: 650,
    publisher: 'مؤسسة الرسالة',
  },
  {
    id: '3',
    title: 'بداية المجتهد ونهاية المقتصد',
    author: 'ابن رشد',
    category: 'Fiqh',
    year: 1198,
    coverUrl: 'https://picsum.photos/300/450?random=3',
    description: 'كتاب في الفقه المقارن، ذكر فيه المؤلف مسائل الأحكام المتفق عليها والمختلف فيها.',
    pages: 900,
    publisher: 'دار المعرفة',
  },
  {
    id: '4',
    title: 'الرحيق المختوم',
    author: 'صفي الرحمن المباركفوري',
    category: 'History',
    year: 1979,
    coverUrl: 'https://picsum.photos/300/450?random=4',
    description: 'بحث في السيرة النبوية على صاحبها أفضل الصلاة والسلام.',
    pages: 520,
    publisher: 'دار الوفاء',
  },
  {
    id: '5',
    title: 'زاد المعاد في هدي خير العباد',
    author: 'ابن القيم',
    category: 'Seerah',
    year: 1350,
    coverUrl: 'https://picsum.photos/300/450?random=5',
    description: 'كتاب في الفقه والسيرة والتاريخ والطب النبوي.',
    pages: 2100,
    publisher: 'مكتبة المنار',
  },
  {
    id: '6',
    title: 'الأربعون النووية',
    author: 'النووي',
    category: 'Hadith',
    year: 1270,
    coverUrl: 'https://picsum.photos/300/450?random=6',
    description: 'متن يجمع أربعين حديثاً في مباني الإسلام وقواعد الأحكام.',
    pages: 80,
    publisher: 'دار السلام',
  },
  {
    id: '7',
    title: 'صحيح البخاري',
    author: 'البخاري',
    category: 'Hadith',
    year: 870,
    coverUrl: 'https://picsum.photos/300/450?random=7',
    description: 'أصح الكتب بعد كتاب الله عز وجل، جمعه الإمام البخاري.',
    pages: 4000,
    publisher: 'دار التأصيل',
  },
  {
    id: '8',
    title: 'مقدمة ابن خلدون',
    author: 'ابن خلدون',
    category: 'History',
    year: 1377,
    coverUrl: 'https://picsum.photos/300/450?random=8',
    description: 'كتاب ألفه ابن خلدون سنة 1377م كمقدمة لمؤلفه الضخم كتاب العبر.',
    pages: 850,
    publisher: 'دار يعرب',
  }
];

export const CATEGORIES = ['All', 'Tafsir', 'Hadith', 'Fiqh', 'History', 'Seerah', 'Aqeedah'];

// Helper to generate levels dynamically or static
const generateStudentBooks = (level: number): Book[] => {
    return Array.from({ length: 4 }).map((_, i) => ({
        id: `level-${level}-book-${i}`,
        title: `کتێبی ئاستی ${level} - بەشی ${i + 1}`,
        author: 'لیژنەی زانستی',
        category: 'Student',
        year: 1445,
        coverUrl: `https://picsum.photos/300/450?random=10${level}${i}`,
        description: `ئەم کتێبە تایبەتە بە ئاستی ${level} بۆ فێرخوازانی زانستە شەرعییەکان.`,
        pages: 120 + (level * 20),
        publisher: 'کتێبخانەی هودا',
        isStudentBook: true
    }));
};

export const STUDENT_LEVELS: StudentLevel[] = [
    { id: 'level-1', title: '1', books: generateStudentBooks(1) },
    { id: 'level-2', title: '2', books: generateStudentBooks(2) },
    { id: 'level-3', title: '3', books: generateStudentBooks(3) },
    { id: 'level-4', title: '4', books: generateStudentBooks(4) },
    { id: 'level-5', title: '5', books: generateStudentBooks(5) },
    { id: 'level-6', title: '6', books: generateStudentBooks(6) },
    { id: 'level-7', title: '7', books: generateStudentBooks(7) },
    { id: 'level-8', title: '8', books: generateStudentBooks(8) },
];

// SAMPLE EXAMS DATA
export const EXAMS: Record<string, Exam> = {
    // Adding exam for the first book of Level 1 as an example
    'level-1-book-0': {
        bookId: 'level-1-book-0',
        passingScore: 60,
        questions: [
            {
                id: 'q1',
                text: 'پایەکانی ئیسلام چەندن؟',
                options: ['٣', '٥', '٦', '٤'],
                correctAnswer: 1 // Index 1 is '٥'
            },
            {
                id: 'q2',
                text: 'یەکەم پایەی ئیسلام چییە؟',
                options: ['نوێژ', 'ڕۆژوو', 'شایەتومان', 'حەج'],
                correctAnswer: 2
            },
            {
                id: 'q3',
                text: 'نوێژ لە شەو و ڕۆژێکدا چەند جار فەرزە؟',
                options: ['٣ جار', '٤ جار', '٥ جار', '٦ جار'],
                correctAnswer: 2
            },
             {
                id: 'q4',
                text: 'ڕۆژووی ڕەمەزان لە چ وەرزێکدا واجبە؟',
                options: ['بەهار', 'هاوین', 'مانگی ڕەمەزان', 'زستان'],
                correctAnswer: 2
            },
            {
                id: 'q5',
                text: 'قیبلەی موسڵمانان دەکەوێتە کوێ؟',
                options: ['مەککە', 'مەدیینە', 'قودس', 'بەغدا'],
                correctAnswer: 0
            }
        ]
    }
};