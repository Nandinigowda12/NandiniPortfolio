
// 1. Welcome message
console.log("Welcome to Nandini's Portfolio!");

// 2. Smooth navigation
document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function() {
        console.log("Navigation clicked:", this.textContent);
    });

});

// 3. Project card animation
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {

    card.addEventListener('mouseenter', function() {
        this.style.transform = "translateY(-8px)";
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = "translateY(0)";
    });

});

// 4. Current year in footer
const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Nandini Koneru. All Rights Reserved.`;
}

// 5. Contact button message
const contactSection = document.querySelector('#contact');

console.log("Portfolio JavaScript loaded successfully!");
