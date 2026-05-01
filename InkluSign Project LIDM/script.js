// ===== MOBILE NAV TOGGLE =====
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ===== KAMUS DATA & SEARCH =====
const kamusData = [
    { kata: 'Halo', deskripsi: 'Lambaikan tangan ke kanan dan kiri', kategori: 'Salam', gambar: 'halo.gif' },
    { kata: 'Terima Kasih', deskripsi: 'Sentuh dagu lalu gerakkan tangan ke depan', kategori: 'Salam', gambar: 'terima-kasih.gif' },
    { kata: 'Maaf', deskripsi: 'Telapak tangan di dada, gerakan memutar', kategori: 'Salam', gambar: 'maaf.gif' },
    { kata: 'Ayah', deskripsi: 'Jempol di dahi', kategori: 'Keluarga', gambar: 'ayah.gif' },
    { kata: 'Ibu', deskripsi: 'Jempol di pipi', kategori: 'Keluarga', gambar: 'ibu.gif' },
    { kata: 'Saya', deskripsi: 'Tunjuk diri sendiri di dada', kategori: 'Kata Ganti', gambar: 'saya.gif' },
    { kata: 'Kamu', deskripsi: 'Tunjuk ke arah lawan bicara', kategori: 'Kata Ganti', gambar: 'kamu.gif' },
    { kata: 'Makan', deskripsi: 'Gerakan tangan ke mulut', kategori: 'Aktivitas', gambar: 'makan.gif' },
    { kata: 'Minum', deskripsi: 'Gerakan memegang gelas ke mulut', kategori: 'Aktivitas', gambar: 'minum.gif' },
    { kata: 'Sekolah', deskripsi: 'Kedua tangan membentuk buku terbuka', kategori: 'Tempat', gambar: 'sekolah.gif' },
    // Tambahkan lebih banyak kata...
];

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const kamusResults = document.getElementById('kamusResults');

function renderKamus(data) {
    kamusResults.innerHTML = data.map(item => `
        <div class="kamus-item">
            <div class="kamus-visual">
                <img src="images/${item.gambar}" alt="Isyarat ${item.kata}" 
                     onerror="this.src='[via.placeholder.com](https://via.placeholder.com/120?text=${item.kata})'">
            </div>
            <div class="kamus-info">
                <h4>${item.kata}</h4>
                <p>${item.deskripsi}</p>
                <span class="kamus-category">${item.kategori}</span>
            </div>
        </div>
    `).join('');
}

function searchKamus() {
    const query = searchInput.value.toLowerCase().trim();
    if (query === '') {
        renderKamus(kamusData);
        return;
    }
    const filtered = kamusData.filter(item => 
        item.kata.toLowerCase().includes(query) ||
        item.kategori.toLowerCase().includes(query)
    );
    renderKamus(filtered);
}

searchBtn.addEventListener('click', searchKamus);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') searchKamus();
});

// Alphabet filter
document.querySelectorAll('.alpha-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.alpha-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const letter = btn.dataset.letter;
        if (letter === 'all') {
            renderKamus(kamusData);
        } else {
            const filtered = kamusData.filter(item => 
                item.kata.toUpperCase().startsWith(letter)
            );
            renderKamus(filtered);
        }
    });
});

// Initial render
renderKamus(kamusData);


// ===== QUIZ FUNCTIONALITY =====
const quizQuestions = [
    {
        gambar: 'terima-kasih.gif',
        pertanyaan: 'Isyarat apa yang ditunjukkan?',
        pilihan: ['Maaf', 'Terima Kasih', 'Tolong', 'Sama-sama'],
        jawaban: 1
    },
    {
        gambar: 'halo.gif',
        pertanyaan: 'Isyarat apa yang ditunjukkan?',
        pilihan: ['Selamat Tinggal', 'Apa Kabar', 'Halo', 'Sampai Jumpa'],
        jawaban: 2
    },
    {
        gambar: 'makan.gif',
        pertanyaan: 'Isyarat apa yang ditunjukkan?',
        pilihan: ['Minum', 'Tidur', 'Makan', 'Lapar'],
        jawaban: 2
    },
    // Tambahkan lebih banyak soal...
];

let currentQuestion = 0;
let score = 0;

const quizProgress = document.querySelector('.quiz-progress');
const quizScore = document.querySelector('.quiz-score');
const quizImage = document.querySelector('.quiz-image img');
const quizQuestionText = document.querySelector('.quiz-question p');
const optionBtns = document.querySelectorAll('.option-btn');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestionBtn = document.getElementById('nextQuestion');

function loadQuestion() {
    const q = quizQuestions[currentQuestion];
    quizProgress.textContent = `Soal ${currentQuestion + 1} dari ${quizQuestions.length}`;
    quizScore.textContent = `Skor: ${score}`;
    quizQuestionText.textContent = q.pertanyaan;
    quizImage.src = `images/${q.gambar}`;
    quizImage.onerror = () => {
        quizImage.src = `[via.placeholder.com](https://via.placeholder.com/180?text=Soal+${currentQuestion) + 1}`;
    };
    
    optionBtns.forEach((btn, index) => {
        btn.textContent = q.pilihan[index];
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });
    
    quizFeedback.classList.remove('show', 'correct', 'wrong');
    nextQuestionBtn.style.display = 'none';
}

optionBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const q = quizQuestions[currentQuestion];
        optionBtns.forEach(b => b.disabled = true);
        
        if (index === q.jawaban) {
            btn.classList.add('correct');
            quizFeedback.textContent = '✅ Benar! Hebat!';
            quizFeedback.classList.add('show', 'correct');
            score++;
            quizScore.textContent = `Skor: ${score}`;
        } else {
            btn.classList.add('wrong');
            optionBtns[q.jawaban].classList.add('correct');
            quizFeedback.textContent = `❌ Salah. Jawaban yang benar: ${q.pilihan[q.jawaban]}`;
            quizFeedback.classList.add('show', 'wrong');
        }
        
        nextQuestionBtn.style.display = 'block';
    });
});

nextQuestionBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        // Quiz selesai
        document.querySelector('.quiz-card').innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h2>🎉 Quiz Selesai!</h2>
                <p style="font-size: 1.5rem; margin: 1rem 0;">
                    Skor Akhir: <strong>${score}/${quizQuestions.length}</strong>
                </p>
                <p>${score === quizQuestions.length ? 'Sempurna! Kamu luar biasa!' : 
                   score >= quizQuestions.length / 2 ? 'Bagus! Terus belajar ya!' : 
                   'Jangan menyerah! Coba lagi!'}</p>
                <button class="btn btn-primary" onclick="location.reload()">Ulangi Quiz</button>
            </div>
        `;
    }
});

// Initialize quiz
if (quizQuestions.length > 0) {
    loadQuestion();
}


// ===== MATERI CARD CLICK =====
document.querySelectorAll('.materi-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        alert(`Materi "${card.querySelector('h3').textContent}" akan segera tersedia!\n\nFitur detail materi dalam pengembangan.`);
        // Di implementasi nyata, ini akan membuka halaman detail materi
    });
});


// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});
