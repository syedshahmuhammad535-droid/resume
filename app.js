// Floating Background Hearts Creator
const bgHearts = document.getElementById('bgHearts');
const heartEmojis = ['❤️', '💖', '💕', '🌸', '✨', '🌹'];

function createHeart() {
    if (!bgHearts) return;

    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';

    bgHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);

// Elements Selection
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainCard = document.getElementById('card');
const successCard = document.getElementById('successCard');

// "No" Button Dodging Logic
function moveNoButton() {
    const padding = 30;
    const btnWidth = noBtn.offsetWidth || 120;
    const btnHeight = noBtn.offsetHeight || 40;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Hover aur Touch support
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});
noBtn.addEventListener('click', moveNoButton);

// "Yes" Button Click Handler
yesBtn.addEventListener('click', () => {
    mainCard.classList.add('hidden');
    noBtn.classList.add('hidden'); // 'No' button ko bhi hide kar dega
    successCard.classList.remove('hidden');

    // Heart Explosion Animation
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 30);
    }
});