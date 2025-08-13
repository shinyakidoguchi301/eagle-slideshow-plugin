export function setupCrossfadeEffect(container, imageSources = [], interval = 4000) {
    if (!container) {
        console.error('setupCrossfadeEffect: container is null');
        return;
    }

    if (!Array.isArray(imageSources) || imageSources.length === 0) {
        console.warn('setupCrossfadeEffect: imageSources is empty or invalid');
        return;
    }

    container.innerHTML = '';
    container.classList.add('crossfade-container');

    const images = [];
    let loadedCount = 0;

    imageSources.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'crossfade-image';
        img.onload = () => {
            loadedCount++;
            if (loadedCount === imageSources.length) {
                startCrossfade(images, interval);
            }
        };
        img.onerror = () => {
            console.warn(`Image failed to load: ${src}`);
        };
        container.appendChild(img);
        images.push(img);
    });
}

function startCrossfade(images, interval) {
    let currentIndex = 0;
    images[currentIndex].classList.add('active');

    setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('active');
    }, interval);
}
