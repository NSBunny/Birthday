// Stars background
const starsContainer = document.getElementById('stars');
const starCount = 100;

for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
    starsContainer.appendChild(star);
}

// Confetti Effect
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 10 + 5;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 + 2;
        this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function initConfetti() {
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateConfetti);
}

const celebrateBtn = document.getElementById('celebrate-btn');
celebrateBtn.addEventListener('click', () => {
    initConfetti();
    animateConfetti();
    celebrateBtn.textContent = "More Celebration! 🎉";

    // Play a subtle sound or trigger more animations
    const colors = ['#ff85a2', '#ffd700', '#ffb7c5', '#ffffff'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createBalloon(), i * 100);
    }
});

// Interactive Candles
const candles = document.querySelectorAll('.candle');
let candlesBlown = 0;

candles.forEach(candle => {
    candle.addEventListener('click', () => {
        const flame = candle.querySelector('.flame');
        if (!flame.classList.contains('off')) {
            flame.classList.add('off');
            candlesBlown++;

            if (candlesBlown === candles.length) {
                setTimeout(() => {
                    alert("Happy Birthday Reetu! 🎂✨");
                    initConfetti();
                    animateConfetti();
                }, 500);
            }
        }
    });
});

// Floating Balloons (Dynamic)
function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const colors = ['#ff85a2', '#ffb7c5', '#ffd700', '#b3e5fc', '#c8e6c9'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    balloon.style.cssText = `
        position: fixed;
        bottom: -100px;
        left: ${Math.random() * 100}vw;
        width: 50px;
        height: 70px;
        background: ${color};
        border-radius: 50%;
        z-index: 99;
        transition: transform 5s linear;
        pointer-events: none;
        opacity: 0.8;
    `;

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.style.transform = `translateY(-${window.innerHeight + 200}px) translateX(${Math.random() * 100 - 50}px)`;
    }, 100);

    setTimeout(() => {
        balloon.remove();
    }, 6000);
}
