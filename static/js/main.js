// --- THEME SYSTEM ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlEl = document.documentElement;

function setTheme(theme) {
    htmlEl.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        themeIcon.setAttribute('data-lucide', 'sun');
    } else {
        themeIcon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
}

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-bs-theme');
        setTheme(current === 'light' ? 'dark' : 'light');
    });
}

// --- SEARCH & FILTER ---
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const bookItems = document.querySelectorAll('.book-item');
const noResults = document.getElementById('noResults');

function filterBooks() {
    const query = searchInput.value.toLowerCase();
    const activeCat = document.querySelector('.filter-btn.active').dataset.cat;
    let visibleCount = 0;

    bookItems.forEach(item => {
        const title = item.dataset.title.toLowerCase();
        const author = item.dataset.author.toLowerCase();
        const cat = item.dataset.cat;

        const matchesSearch = title.includes(query) || author.includes(query);
        const matchesCat = activeCat === 'All' || cat === activeCat;

        if (matchesSearch && matchesCat) {
            item.style.display = 'block';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    if (noResults) noResults.classList.toggle('d-none', visibleCount > 0);
}

if(searchInput) {
    searchInput.addEventListener('input', filterBooks);
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active', 'btn-primary', 'text-white'));
            filterBtns.forEach(b => b.classList.add('btn-outline-custom'));
            
            btn.classList.add('active', 'btn-primary', 'text-white');
            btn.classList.remove('btn-outline-custom');
            filterBooks();
        });
    });
}

// --- BOOK MODAL ---
let currentExamData = null;
const bookModal = new bootstrap.Modal(document.getElementById('bookModal'));

function openBookModal(bookId) {
    // Fetch book details
    fetch(`/api/book/${bookId}`)
        .then(res => res.json())
        .then(data => {
            if(data.error) return;
            const book = data.book;
            
            document.getElementById('modalBookTitle').textContent = book.title;
            document.getElementById('modalBookAuthor').textContent = book.author;
            document.getElementById('modalBookCat').textContent = book.category;
            document.getElementById('modalBookYear').textContent = book.year;
            document.getElementById('modalBookPages').textContent = book.pages;
            document.getElementById('modalBookDesc').textContent = book.description;
            document.getElementById('modalBookCover').src = book.coverUrl;
            
            const examBtn = document.getElementById('examBtn');
            if (data.hasExam) {
                examBtn.classList.remove('d-none');
                examBtn.setAttribute('data-id', book.id);
            } else {
                examBtn.classList.add('d-none');
            }

            bookModal.show();
        });
}

async function shareBook() {
    const title = document.getElementById('modalBookTitle').textContent;
    const author = document.getElementById('modalBookAuthor').textContent;
    
    const shareData = {
        title: title,
        text: `Check out this book: ${title} by ${author}`,
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.warn('Share failed', err);
            copyToClipboard(shareData.text);
        }
    } else {
        copyToClipboard(shareData.text);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text + ' ' + window.location.href).then(() => {
        alert('Link copied to clipboard!'); 
    });
}

// --- EXAM LOGIC ---
const examModal = new bootstrap.Modal(document.getElementById('examModal'));
let currentQuestions = [];
let currentQIndex = 0;
let score = 0;

function startExam() {
    const bookId = document.getElementById('examBtn').getAttribute('data-id');
    bookModal.hide();
    
    fetch(`/api/exam/${bookId}`)
        .then(res => res.json())
        .then(data => {
            currentExamData = data;
            currentQuestions = data.questions;
            document.getElementById('totalQuestionsIntro').textContent = currentQuestions.length;
            resetExamUI();
            examModal.show();
        });
}

function resetExamUI() {
    document.getElementById('examIntro').classList.remove('d-none');
    document.getElementById('examQuestion').classList.add('d-none');
    document.getElementById('examResult').classList.add('d-none');
    currentQIndex = 0;
    score = 0;
}

function runExam() {
    document.getElementById('examIntro').classList.add('d-none');
    document.getElementById('examQuestion').classList.remove('d-none');
    showQuestion();
}

function showQuestion() {
    const q = currentQuestions[currentQIndex];
    document.getElementById('questionText').textContent = q.text;
    
    // Progress Bar
    const percent = ((currentQIndex) / currentQuestions.length) * 100;
    document.getElementById('progressBar').style.width = percent + '%';
    
    // Options
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn option-btn w-100 text-start';
        btn.innerHTML = `<span>${opt}</span>`;
        btn.onclick = () => checkAnswer(idx, btn, q.correctAnswer);
        container.appendChild(btn);
    });

    document.getElementById('nextQBtn').classList.add('d-none');
}

function checkAnswer(selectedIdx, btnElement, correctIdx) {
    // Disable all buttons
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => b.disabled = true);

    if (selectedIdx === correctIdx) {
        btnElement.classList.add('correct');
        // Add check icon
        btnElement.innerHTML += ' <i data-lucide="check-circle" class="float-end"></i>';
        score++;
    } else {
        btnElement.classList.add('wrong');
        btnElement.innerHTML += ' <i data-lucide="x-circle" class="float-end"></i>';
        // Highlight correct one
        btns[correctIdx].classList.add('correct');
    }
    
    lucide.createIcons();
    document.getElementById('nextQBtn').classList.remove('d-none');
}

function nextQuestion() {
    currentQIndex++;
    if (currentQIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('examQuestion').classList.add('d-none');
    document.getElementById('examResult').classList.remove('d-none');
    
    const percentage = Math.round((score / currentQuestions.length) * 100);
    const passed = percentage >= currentExamData.passingScore;
    
    document.getElementById('finalScore').textContent = percentage + '%';
    document.getElementById('passFailMsg').textContent = passed ? TRANS.passed : TRANS.failed;
    document.getElementById('passFailMsg').className = passed ? 'fw-bold text-success mb-4' : 'fw-bold text-danger mb-4';
    
    // Circle Animation
    const circumference = 339.292;
    const offset = circumference - (percentage / 100) * circumference;
    setTimeout(() => {
        document.getElementById('scoreCircle').style.strokeDashoffset = offset;
        document.getElementById('scoreCircle').style.stroke = passed ? '#198754' : '#dc3545';
    }, 100);
}

function resetExam() {
    examModal.hide();
    bookModal.show();
}
