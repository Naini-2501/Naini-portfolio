const animatedContainers = document.querySelectorAll(
    ".about-container, .skills-container, .projects-container, .contact-container"
);
const animatedCards = document.querySelectorAll(
    ".skill-card, .project-card, .info-card"
);
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);
animatedContainers.forEach((element) => {
    observer.observe(element);
});
animatedCards.forEach((element) => {
    observer.observe(element);
});