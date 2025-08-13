export function setupParallaxEffect(imageElement) {
    imageElement.classList.add('parallax'); // 拡大クラスを追加

    imageElement.addEventListener('mousemove', (e) => {
        const rect = imageElement.getBoundingClientRect();
        const offsetX = (e.clientX - rect.left - rect.width / 2) / 30;
        const offsetY = (e.clientY - rect.top - rect.height / 2) / 30;
        imageElement.style.transform = `scale(1.1) translate(${offsetX}px, ${offsetY}px)`;
    });

    imageElement.addEventListener('mouseleave', () => {
        imageElement.style.transform = 'scale(1.5) translate(0, 0)';
    });
}
