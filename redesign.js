(() => {
    const opening = document.querySelector('.opening-flow');
    const hero = document.getElementById('top');
    const story = document.getElementById('handwerk');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = null;

    function updateTransition() {
        frame = null;
        if (!opening || !hero || !story) return;

        if (motionPreference.matches) {
            opening.style.removeProperty('--opening-image-shift');
            opening.style.removeProperty('--opening-image-scale');
            opening.style.removeProperty('--opening-light-shift');
            return;
        }

        const heroRect = hero.getBoundingClientRect();
        const heroProgress = Math.max(0, Math.min(1, -heroRect.top / heroRect.height));
        opening.style.setProperty('--opening-image-shift', `${heroProgress * 24}vh`);
        opening.style.setProperty('--opening-image-scale', `${1.1 - heroProgress * 0.1}`);
        opening.style.setProperty('--opening-light-shift', `${heroProgress * 8}vh`);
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
