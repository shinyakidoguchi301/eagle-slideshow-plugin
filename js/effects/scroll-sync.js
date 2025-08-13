export function setupScrollSyncEffect(imageElement) {
    let latestScrollY = 0;
    let ticking = false;
    let mouseX = 0;
    let mouseY = 0;

    function updateScale() {
        const scrollRatio = latestScrollY / window.innerHeight;
        const step  = Math.min(1 + scrollRatio * 100, 5000);
        const scale = 1 + step * 0.1;

        // transform-origin をマウス位置に設定
        const rect = imageElement.getBoundingClientRect();
        const originX = ((mouseX - rect.left) / rect.width) * 100;
        const originY = ((mouseY - rect.top) / rect.height) * 100;

        imageElement.style.transformOrigin = `${originX}% ${originY}%`;
        imageElement.style.transform = `scale(${scale})`;

        ticking = false;
    }

    function onScroll() {
        latestScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateScale);
            ticking = true;
        }
    }

    function onMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    window.addEventListener('scroll', onScroll);
    window.addEventListener('mousemove', onMouseMove);
}
