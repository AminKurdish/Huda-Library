from flask import Flask, render_template, session, redirect, url_for, request, jsonify
import json

app = Flask(__name__)
app.secret_key = 'kitab_alhuda_secret_key'  # Change this in production

# --- DATA (Converted from constants.ts) ---

LOCALES = {
  'ar': {
    'nav': {
      'home': 'الرئيسية',
      'library': 'المكتبة',
      'student': 'طالب العلم',
      'favorites': 'المفضلة',
      'about': 'عن المكتبة',
      'contact': 'اتصل بنا',
      'login': 'تسجيل الدخول',
      'logout': 'تسجيل الخروج',
      'profile': 'حسابي',
    },
    'hero': {
      'title': 'أهلاً بكم في مكتبة هدى',
      'subtitle': 'استكشف آلاف الكتب في الفقه، التفسير، التاريخ، والعقيدة بتصميم عصري وأنيق.',
      'cta': 'تواصل معنا',
    },
    'filters': {
      'searchPlaceholder': 'ابحث عن كتاب، مؤلف، أو موضوع...',
      'allCategories': 'جميع التصنيفات',
    },
    'book': {
      'pages': 'صفحة',
      'readNow': 'اقرأ الآن',
      'readOnline': 'قراءة مباشرة',
      'download': 'تحميل الكتاب',
      'exam': 'الاختبار',
      'details': 'التفاصيل',
      'publisher': 'الناشر',
      'publishedYear': 'سنة النشر',
      'share': 'مشاركة',
      'shareSuccess': 'تم نسخ الرابط!',
    },
    'exam': {
        'title': 'اختبار الكتاب',
        'startMessage': 'هل أنت مستعد لبدء الاختبار؟',
        'questionsCount': 'عدد الأسئلة',
        'startExam': 'ابدأ الاختبار',
        'next': 'التالي',
        'finish': 'إنهاء',
        'results': 'النتيجة',
        'score': 'الدرجة',
        'passed': 'ناجح',
        'failed': 'راسب',
        'retry': 'إعادة المحاولة',
        'close': 'إغلاق'
    },
    'footer': {
        'rights': '© 2026 المكتبة الإسلامية. جميع الحقوق محفوظة.',
        'links': 'روابط مفيدة'
    }
  },
  'ku': {
    'nav': {
      'home': 'سەرەکی',
      'library': 'کتێبخانە',
      'student': 'خوێندکار',
      'favorites': 'دڵخوازەکان',
      'about': 'دەربارە',
      'contact': 'پەیوەندی',
      'login': 'چوونەژوورەوە',
      'logout': 'چوونەدەرەوە',
      'profile': 'هەژمارەکەم',
    },
    'hero': {
      'title': 'بەخێربێن بۆ کتێبخانەی هودا',
      'subtitle': 'شوێنێک تایبەت بە کتێبە شەرعییەکان',
      'cta': 'پەیوەندی',
    },
    'filters': {
      'searchPlaceholder': 'گەڕان بۆ کتێب، نووسەر، یان بابەت...',
      'allCategories': 'هەموو بەشەکان',
    },
    'book': {
      'pages': 'لاپەڕە',
      'readNow': 'خوێندنەوە',
      'readOnline': 'خوێندنەوەی ئۆنلاین',
      'download': 'داگرتنی کتێب',
      'exam': 'تاقیکردنەوە',
      'details': 'وردەکاری',
      'publisher': 'بڵاوکار',
      'publishedYear': 'ساڵی بڵاوکردنەوە',
      'share': 'بڵاوکردنەوە',
      'shareSuccess': 'بەستەر کۆپی کرا',
    },
    'exam': {
        'title': 'تاقیکردنەوەی کتێب',
        'startMessage': 'ئامادەیت بۆ دەستپێکردنی تاقیکردنەوە؟',
        'questionsCount': 'ژمارەی پرسیار',
        'startExam': 'دەستپێکردن',
        'next': 'دواتر',
        'finish': 'تەواوکردن',
        'results': 'ئەنجام',
        'score': 'نمرە',
        'passed': 'دەرچوویت',
        'failed': 'دەرنەچوویت',
        'retry': 'دووبارە',
        'close': 'داخستن'
    },
    'footer': {
        'rights': '© 2026 کتێبخانەی ئیسلامی. هەموو مافەکان پارێزراون.',
        'links': 'بەستەرە بەسوودەکان'
    }
  }
}

BOOKS = [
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
    'pdfUrl': 'https://noor-book.com/lar3zs'
  },
  {
    'id': '2',
    'title': 'رياض الصالحين',
    'author': 'النووي',
    'category': 'Hadith',
    'year': 1277,
    'coverUrl': 'https://picsum.photos/300/450?random=2',
    'description': 'كتاب يجمع الأحاديث الصحيحة.',
    'pages': 650,
    'publisher': 'مؤسسة الرسالة',
    'pdfUrl': '#'
  },
  {
    'id': '3',
    'title': 'بداية المجتهد',
    'author': 'ابن رشد',
    'category': 'Fiqh',
    'year': 1198,
    'coverUrl': 'https://picsum.photos/300/450?random=3',
    'description': 'كتاب في الفقه المقارن.',
    'pages': 900,
    'publisher': 'دار المعرفة',
    'pdfUrl': '#'
  },
   {
    'id': '4',
    'title': 'الرحيق المختوم',
    'author': 'المباركفوري',
    'category': 'Seerah',
    'year': 1979,
    'coverUrl': 'https://picsum.photos/300/450?random=4',
    'description': 'بحث في السيرة النبوية.',
    'pages': 520,
    'publisher': 'دار الوفاء',
    'pdfUrl': '#'
  }
]

# Generate Student Books
STUDENT_BOOKS = []
for level in range(1, 9):
    for i in range(4):
        STUDENT_BOOKS.append({
            'id': f'level-{level}-book-{i}',
            'title': f'کتێبی ئاستی {level} - بەشی {i + 1}',
            'author': 'لیژنەی زانستی',
            'category': 'Student',
            'level': level,
            'year': 1445,
            'coverUrl': f'https://picsum.photos/300/450?random=10{level}{i}',
            'description': f'ئەم کتێبە تایبەتە بە ئاستی {level} بۆ فێرخوازانی زانستە شەرعییەکان.',
            'pages': 120 + (level * 20),
            'publisher': 'کتێبخانەی هودا',
            'isStudentBook': True,
            'pdfUrl': '#'
        })

ALL_BOOKS = BOOKS + STUDENT_BOOKS

EXAMS = {
    'level-1-book-0': {
        'bookId': 'level-1-book-0',
        'passingScore': 60,
        'questions': [
            {'id': 'q1', 'text': 'پایەکانی ئیسلام چەندن؟', 'options': ['٣', '٥', '٦', '٤'], 'correctAnswer': 1},
            {'id': 'q2', 'text': 'یەکەم پایەی ئیسلام چییە؟', 'options': ['نوێژ', 'ڕۆژوو', 'شایەتومان', 'حەج'], 'correctAnswer': 2},
            {'id': 'q3', 'text': 'نوێژ لە شەو و ڕۆژێکدا چەند جار فەرزە؟', 'options': ['٣ جار', '٤ جار', '٥ جار', '٦ جار'], 'correctAnswer': 2},
        ]
    }
}

CATEGORIES = ['All', 'Tafsir', 'Hadith', 'Fiqh', 'History', 'Seerah', 'Aqeedah']

# --- ROUTES ---

@app.route('/')
def home():
    if 'lang' not in session:
        session['lang'] = 'ku'
    
    lang = session['lang']
    t = LOCALES[lang]
    
    return render_template('index.html', t=t, books=BOOKS, categories=CATEGORIES, lang=lang)

@app.route('/student')
def student():
    lang = session.get('lang', 'ku')
    t = LOCALES[lang]
    
    levels = {}
    for i in range(1, 9):
        levels[i] = [b for b in STUDENT_BOOKS if b.get('level') == i]

    return render_template('student.html', t=t, levels=levels, lang=lang)

@app.route('/set_lang/<lang>')
def set_lang(lang):
    if lang in ['ar', 'ku']:
        session['lang'] = lang
    return redirect(request.referrer or url_for('home'))

@app.route('/api/book/<book_id>')
def get_book(book_id):
    book = next((b for b in ALL_BOOKS if b['id'] == book_id), None)
    if book:
        # Check if exam exists
        has_exam = book['id'] in EXAMS
        return jsonify({'book': book, 'hasExam': has_exam})
    return jsonify({'error': 'Book not found'}), 404

@app.route('/api/exam/<book_id>')
def get_exam(book_id):
    if book_id in EXAMS:
        return jsonify(EXAMS[book_id])
    return jsonify({'error': 'Exam not found'}), 404

if __name__ == '__main__':
    app.run(debug=True)
