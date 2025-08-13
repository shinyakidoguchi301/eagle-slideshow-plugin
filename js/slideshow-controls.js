import { playMusic, pauseMusic } from './music-controller.js';

export function setupSlideshowControls(core) {
    const playPauseButton = document.getElementById('play-pause-button');
    const nextButton = document.getElementById('next-button');
    const prevButton = document.getElementById('prev-button');

    let isPlaying = true;
    let interval;

    function updatePlayPauseButton() {
        playPauseButton.textContent = isPlaying ? '■' : '▶';
    }

    function startSlideshow() {
        interval = setInterval(() => core.next(), 5000);
        playMusic();
    }

    function stopSlideshow() {
        clearInterval(interval);
        pauseMusic();
    }

    playPauseButton.addEventListener('click', () => {
        if (isPlaying) {
            stopSlideshow();
        } else {
            startSlideshow();
        }
        isPlaying = !isPlaying;
        updatePlayPauseButton();
    });

    nextButton.addEventListener('click', () => {
        core.next();
        resetInterval();
    });

    prevButton.addEventListener('click', () => {
        core.prev();
        resetInterval();
    });

    function resetInterval() {
        if (isPlaying) {
            stopSlideshow();
            startSlideshow();
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') core.next();
        if (e.key === 'ArrowLeft') core.prev();
        resetInterval();
    });

    updatePlayPauseButton();
    startSlideshow();
}
