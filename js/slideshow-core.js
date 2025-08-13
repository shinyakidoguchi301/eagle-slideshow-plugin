import { applySelectedAnimations } from './effects/animation-controller.js';

export function setupSlideshowCore({ images, onImageChange }) {
    const slideshowImage = document.getElementById('slideshow-image');
    let currentIndex = 0;

    function updateImage(index, selectedEffects = []) {
        currentIndex = index;
        const rawPath = images[currentIndex].filePath;
        const decodedPath = decodeURIComponent(rawPath);
        slideshowImage.src = `file://${decodedPath}`;
        applySelectedAnimations(slideshowImage, selectedEffects, images);
        if (onImageChange) onImageChange(currentIndex);
    }

    return {
        getCurrentIndex: () => currentIndex,
        setCurrentIndex: (index, effects = []) => updateImage(index, effects),
        next: (effects = []) => updateImage((currentIndex + 1) % images.length, effects),
        prev: (effects = []) => updateImage((currentIndex - 1 + images.length) % images.length, effects),
    };
}
