export function setupTilt3DEffect(imageElement) {
    imageElement.style.transition = 'transform 0.2s ease';

    function handleTilt(x, y, rect) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (x - centerX) / 20;
        imageElement.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
    }

    imageElement.addEventListener('mousemove', (e) => {
        const rect = imageElement.getBoundingClientRect();
        handleTilt(e.clientX - rect.left, e.clientY - rect.top, rect);
    });

    imageElement.addEventListener('mouseleave', () => {
        imageElement.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });

    imageElement.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        const rect = imageElement.getBoundingClientRect();
        handleTilt(touch.clientX - rect.left, touch.clientY - rect.top, rect);
    });

    imageElement.addEventListener('touchend', () => {
        imageElement.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}
