import { setupParallaxEffect } from './parallax.js';
import { setupParticlesEffect } from './particles.js';
import { setupTilt3DEffect } from './tilt3d.js';
import { setupScrollSyncEffect } from './scroll-sync.js';
import { setupSVGMaskEffect } from './svg-mask.js';
import { setupCinemagraphEffect } from './cinemagraph.js';
import { setupCrossfadeEffect } from './crossfade.js';

let particlesEnabled = false;

const transformEffects = ['parallax', 'tilt3d', 'scroll-sync', 'elegant-motion'];
const exclusiveEffects = ['cinemagraph', 'crossfade'];
const cssEffects = [
    'fade-in', 'slide-in', 'zoom-in', 'kenburns',
    'glitch', 'crossfade', 'elegant-motion'
];

function applyCssAnimation(imageElement, effectName) {
    console.log('[DEBUG] applyCssAnimation:', effectName);
    imageElement.classList.remove(effectName);
    void imageElement.offsetWidth;
    imageElement.classList.add(effectName);
}

export function resetAllEffects(imageElement) {
    console.log('[DEBUG] resetAllEffects');
    imageElement.className = '';
    imageElement.style.transform = '';

    const canvas = imageElement.parentElement.querySelector('.particles-canvas');
    if (canvas) {
        canvas.remove();
        particlesEnabled = false;
    }
}

export function applyAnimationEffect(imageElement, effectName, images = []) {
    console.log('[DEBUG] applyAnimationEffect:', effectName);
    if (!effectName || !imageElement) return;

    if (exclusiveEffects.includes(effectName)) {
        imageElement.className = '';
        imageElement.style.transform = '';

        if (effectName === 'cinemagraph') {
            const container = imageElement.parentElement;
            setupCinemagraphEffect(container, imageElement.src, './assets/video/loop.mp4');
        }

        if (effectName === 'crossfade') {
            const container = document.getElementById('slideshow');
            const imageSources = images.map(item => `file://${decodeURIComponent(item.filePath)}`);
            setupCrossfadeEffect(container, imageSources);
        }

        return;
    }

    if (effectName === 'particles') {
        const canvas = imageElement.parentElement.querySelector('.particles-canvas');
        if (particlesEnabled && canvas) {
            canvas.remove();
            particlesEnabled = false;
        } else {
            setupParticlesEffect(imageElement.parentElement);
            particlesEnabled = true;
        }
        return;
    }

    if (cssEffects.includes(effectName)) {
        applyCssAnimation(imageElement, effectName);
    }

    switch (effectName) {
        case 'parallax':
            setupParallaxEffect(imageElement);
            break;
        case 'tilt3d':
            setupTilt3DEffect(imageElement);
            break;
        case 'scroll-sync':
            setupScrollSyncEffect(imageElement);
            break;
        case 'svg-mask':
            setupSVGMaskEffect(imageElement, 'circle');
            break;
        case 'elegant-motion':
            break;
        default:
            break;
    }
}

export function applySelectedAnimations(imageElement, selectedEffects, images = []) {
    console.log('[DEBUG] applySelectedAnimations:', selectedEffects);
    resetAllEffects(imageElement);

    const transformExclusive = ['parallax', 'tilt3d', 'scroll-sync'];
    const exclusiveSelected = selectedEffects.find(e => exclusiveEffects.includes(e));
    const transformSelected = selectedEffects.find(e => transformExclusive.includes(e));

    if (exclusiveSelected) {
        applyAnimationEffect(imageElement, exclusiveSelected, images);
        return;
    }

    selectedEffects.forEach(effect => {
        if (transformExclusive.includes(effect) && effect !== transformSelected) return;
        applyAnimationEffect(imageElement, effect, images);
    });
}
