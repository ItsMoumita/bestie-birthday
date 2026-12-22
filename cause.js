// Reasons database
const reasons = [
    {
        text: "You’re such a wonderful person, and I feel lucky to share such a good bond with you. 💖",
        emoji: "🌟",
        gif: "gif1.gif"
    },
    {
        text: "Life feels a little easier knowing there's someone like you in my corner. 🌸 ",
        emoji: "💗",
        gif: "gif2.gif"
    },
    {
        text: "Wishing you success, happiness, and everything your heart desires. ✨ ",
        emoji: "💕",
        gif: "gif1.gif"
    },
    {
        text: "Stay the amazing girl you are—always spreading positivity around. Have the happiest year ahead! 🥳 ",
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;

    card.appendChild(text);
    card.appendChild(gifOverlay);

    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);

        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;

        currentReasonIndex++;

        if (currentReasonIndex === reasons.length) {
            shuffleButton.textContent = "Enter Our Storylane 💫";
            shuffleButton.classList.add('story-mode');
            gsap.to('.teddy-hug', { scale: 1, duration: 1, ease: "back.out" });
            gsap.to('.ending-text', { opacity: 1, y: 0, duration: 1, delay: 0.5 });
        }

        // Create floating elements
        createFloatingElement();

        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    if (currentReasonIndex < reasons.length) {
        displayNewReason();
    } else {
        gsap.to('body', { opacity: 0, duration: 1, onComplete: () => location.href = 'last.html' });
    }
});

// Show the page again after pressing Back
window.addEventListener('pageshow', () => gsap.set('body', { opacity: 1 }));

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);