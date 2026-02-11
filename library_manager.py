import sqlite3
import json
import os

# Database setup
DB_NAME = "library.db"

def connect_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS books (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            author TEXT NOT NULL,
            category TEXT NOT NULL,
            year INTEGER,
            coverUrl TEXT,
            description TEXT,
            pages INTEGER,
            publisher TEXT,
            isStudentBook BOOLEAN DEFAULT 0,
            level INTEGER DEFAULT 0
        )
    ''')
    conn.commit()
    return conn

def add_book():
    conn = connect_db()
    cursor = conn.cursor()
    
    print("\n--- زیادکردنی کتێبی نوێ ---")
    
    # Generate ID based on timestamp or count for simplicity
    cursor.execute("SELECT COUNT(*) FROM books")
    count = cursor.fetchone()[0]
    book_id = str(count + 1)
    
    title = input("ناوی کتێب: ")
    author = input("نووسەر: ")
    
    print("\nبەشەکان: Tafsir, Hadith, Fiqh, History, Seerah, Aqeedah, Student")
    category = input("بەشی کتێب (Category): ")
    
    year = input("ساڵی بڵاوکردنەوە (کۆچی): ")
    cover_url = input("لینکی وێنەی بەرگ (بە بەتاڵی جێبهێڵە بۆ ڕەمەکی): ")
    if not cover_url:
        cover_url = f"https://picsum.photos/300/450?random={book_id}"
        
    description = input("کورتەیەک دەربارەی کتێب: ")
    pages = input("ژمارەی لاپەڕە: ")
    publisher = input("بڵاوکار: ")
    
    is_student = input("آیا ئەم کتێبە بۆ خوێندکارە؟ (y/n): ").lower() == 'y'
    level = 0
    if is_student:
        level = int(input("ئاستی خوێندن (1-8): "))
        category = "Student" # Force category for student books

    cursor.execute('''
        INSERT INTO books (id, title, author, category, year, coverUrl, description, pages, publisher, isStudentBook, level)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (book_id, title, author, category, int(year), cover_url, description, int(pages), publisher, is_student, level))
    
    conn.commit()
    print("✅ کتێبەکە بە سەرکەوتوویی زیادکرا!")
    conn.close()

def export_to_typescript():
    conn = connect_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM books")
    books = cursor.fetchall()
    
    # Format for General Books
    ts_output = "export const BOOKS: Book[] = [\n"
    
    student_levels = {i: [] for i in range(1, 9)}
    
    for book in books:
        b_id, title, author, cat, year, url, desc, pg, pub, is_std, lvl = book
        
        book_obj = f"""  {{
    id: '{b_id}',
    title: '{title}',
    author: '{author}',
    category: '{cat}',
    year: {year},
    coverUrl: '{url}',
    description: '{desc}',
    pages: {pg},
    publisher: '{pub}',
    isStudentBook: {'true' if is_std else 'false'}
  }},"""
        
        # If it's a normal book or student book, add to main list
        ts_output += book_obj + "\n"
        
        # If student book, also track for levels
        if is_std and 1 <= lvl <= 8:
            student_levels[lvl].append(book_obj.strip().rstrip(','))

    ts_output += "];\n\n"
    
    # Format for Student Levels
    ts_output += "// STUDENT LEVELS CONFIGURATION\n"
    ts_output += "export const STUDENT_LEVELS: StudentLevel[] = [\n"
    
    for i in range(1, 9):
        books_str = ",\n      ".join(student_levels[i])
        ts_output += f"""  {{ 
    id: 'level-{i}', 
    title: '{i}', 
    books: [
      {books_str}
    ] 
  }},\n"""
    
    ts_output += "];"
    
    print("\n" + "="*50)
    print("کۆدی خوارەوە کۆپی بکە و بیخەرە ناو constants.ts")
    print("="*50 + "\n")
    print(ts_output)
    print("\n" + "="*50)
    conn.close()

def main():
    connect_db()
    while True:
        print("\n--- سیستەمی بەڕێوەبردنی کتێبخانە ---")
        print("1. زیادکردنی کتێب")
        print("2. وەرگرتنی کۆد بۆ وێبسایت (Export)")
        print("3. دەرچوون")
        
        choice = input("ژمارەیەک هەڵبژێرە: ")
        
        if choice == '1':
            add_book()
        elif choice == '2':
            export_to_typescript()
        elif choice == '3':
            break
        else:
            print("هەڵبژاردنەکە هەڵەیە!")

if __name__ == "__main__":
    main()
