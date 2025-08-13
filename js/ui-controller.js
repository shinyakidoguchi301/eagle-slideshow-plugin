import { setupSlideshowCore } from './slideshow-core.js';
import { setupSlideshowControls } from './slideshow-controls.js';
import { setupRating } from './rating.js';
import { setupMusicController } from './music-controller.js';

export function setupSlideshowUI({ images, onRatingChange, onClose, onImageChange }) {
    const slideshowContainer = document.getElementById('slideshow');
    const closeButton = document.getElementById('close-button');

    const core = setupSlideshowCore({ images, onImageChange });
    const rating = setupRating(images, onRatingChange);

    setupSlideshowControls(core);
    setupMusicController();

    core.setCurrentIndex(0);
    rating.updateRating(core.getCurrentIndex());

    closeButton.addEventListener('click', () => {
        slideshowContainer.style.display = 'none';
        if (onClose) onClose();
        window.close();
    });
}
