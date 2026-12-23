(() => {
    const hero = document.getElementById('top');
    const story = document.getElementById('handwerk');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = null;

    function updateTransition() {
        frame = null;
        if (!hero || !story) return;

        if (motionPreference.matches) {
            hero.style.removeProperty('--hero-car-shift');
            hero.style.removeProperty('--hero-car-scale');
            hero.style.removeProperty('--hero-light-shift');
            story.style.removeProperty('--story-entry-shift');
            story.style.removeProperty('--story-entry-scale');
            return;
        }

        const heroRect = hero.getBoundingClientRect();
        const heroProgress = Math.max(0, Math.min(1, -heroRect.top / heroRect.height));
        const storyProgress = Math.max(0, Math.min(1, 1 - story.getBoundingClientRect().top / window.innerHeight));
        hero.style.setProperty('--hero-car-shift', `${heroProgress * 18}vh`);
        hero.style.setProperty('--hero-car-scale', 1 + heroProgress * .12);
        hero.style.setProperty('--hero-light-shift', `${heroProgress * 7}vh`);
        story.style.setProperty('--story-entry-shift', `${(1 - storyProgress) * 14}vh`);
        story.style.setProperty('--story-entry-scale', .94 + storyProgress * .06);
    }

    function scheduleTransition() {
        if (frame === null) frame = requestAnimationFrame(updateTransition);
    }

    window.addEventListener('scroll', scheduleTransition, { passive: true });
    window.addEventListener('resize', scheduleTransition);
    motionPreference.addEventListener('change', scheduleTransition);
    scheduleTransition();

    const panels = Array.from(document.querySelectorAll('.story-panel'));
    const scenes = Array.from(document.querySelectorAll('.story-scene'));
    if (!panels.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const index = Number(entry.target.dataset.scene);
            scenes.forEach((scene, sceneIndex) => {
                scene.classList.toggle('is-active', sceneIndex === index);
            });
        });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    panels.forEach(panel => observer.observe(panel));
})();
