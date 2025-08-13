
export function setupCinemagraphEffect(container, imageSrc, videoSrc = './assets/video/loop.mp4') {
    const existingMotionLayer = container.querySelector('.motion-layer');
    if (existingMotionLayer) {
        existingMotionLayer.remove();
    }

    let staticLayer = container.querySelector('.static-layer');
    if (!staticLayer) {
        staticLayer = document.createElement("img");
        staticLayer.className = "static-layer";
        container.appendChild(staticLayer);
    }
    staticLayer.src = imageSrc;
    staticLayer.style.position = 'absolute';
    staticLayer.style.top = '0';
    staticLayer.style.left = '0';
    staticLayer.style.width = '100%';
    staticLayer.style.height = '100%';
    staticLayer.style.zIndex = '1';

    const motionLayer = document.createElement("video");
    motionLayer.src = videoSrc;
    motionLayer.autoplay = true;
    motionLayer.loop = true;
    motionLayer.muted = true;
    motionLayer.className = "motion-layer";
    motionLayer.style.position = 'absolute';
    motionLayer.style.top = '0';
    motionLayer.style.left = '0';
    motionLayer.style.width = '100%';
    motionLayer.style.height = '100%';
    motionLayer.style.objectFit = 'cover';
    motionLayer.style.zIndex = '0';

    container.appendChild(motionLayer);
}
