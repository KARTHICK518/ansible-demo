document.addEventListener('DOMContentLoaded', () => {
    // Interactive 3D effect on main card matching mouse movement
    const mainCard = document.querySelector('.main-card');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && mainCard) {
        heroVisual.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 968) return; // Disable on mob/tablet for performance

            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;

            mainCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            mainCard.style.transition = 'none';
        });

        heroVisual.addEventListener('mouseleave', () => {
            mainCard.style.transform = `rotateY(-10deg) rotateX(5deg)`;
            mainCard.style.transition = 'transform 0.5s ease';
        });
    }

    // Typing effect for the hero title span
    const words = ["AI", "Code", "Speed", "Design"];
    let wordIndex = 0;
    const typeTextElement = document.querySelector('.type-text');
    
    if (typeTextElement) {
        typeTextElement.style.transition = 'opacity 0.5s ease';
        
        setInterval(() => {
            typeTextElement.style.opacity = 0;
            setTimeout(() => {
                wordIndex = (wordIndex + 1) % words.length;
                typeTextElement.textContent = words[wordIndex];
                typeTextElement.style.opacity = 1;
            }, 500); // Wait for fade out
        }, 3000);
    }
});
