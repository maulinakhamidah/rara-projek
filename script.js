const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.nav-dot');

function go(index) {
    sections.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    sections[index].classList.add('active');
    dots[index].classList.add('active');

    // MENGATUR MUSIK BERDASARKAN HALAMAN
    const audio = document.getElementById('audio');
    const vid = document.getElementById('vid');

    // Kalau pindah ke halaman 2 (halaman video, karena index mulai dari 0), matikan musik
    if (index === 2) {
        audio.pause();
        audio.currentTime = 0; // Reset musik ke awal
    }

    // Pause video kalau pindah dari halaman video
    if (index !== 2 && vid) {
        vid.pause();
    }
}

function start() {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    document.getElementById('navbar').classList.add('show');
    setTimeout(() => go(1), 1000);
}

function playMusic() {
    const audio = document.getElementById('audio');
    const mBox = document.getElementById('mBox');
    const msg = document.getElementById('msg');
    if(audio.paused) {
        audio.play();
        mBox.style.opacity = '0';
        setTimeout(() => {
            mBox.style.display = 'none';
            msg.classList.add('show');
        }, 400);
    }
}   