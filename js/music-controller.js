export function setupMusicController() {
    const musicButton = document.getElementById('music-button');
    const backgroundMusic = document.getElementById('background-music');
    const icon = musicButton.querySelector('img');

    function updateMusicButton(isPlaying) {
        icon.src = isPlaying
            ? './assets/icons/pause.svg'
            : './assets/icons/music.svg';
    }

    musicButton.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play().then(() => {
                updateMusicButton(true);
            }).catch(err => {
                console.error('音楽再生エラー:', err);
                updateMusicButton(false);
            });
        } else {
            backgroundMusic.pause();
            updateMusicButton(false);
        }
    });

    backgroundMusic.addEventListener('canplay', () => {
        updateMusicButton(!backgroundMusic.paused);
    });
}

export function playMusic() {
    const audio = document.getElementById('background-music');
    audio?.play();
    const icon = document.querySelector('#music-button img');
    if (icon) icon.src = './assets/icons/pause.svg';
}

export function pauseMusic() {
    const audio = document.getElementById('background-music');
    audio?.pause();
    const icon = document.querySelector('#music-button img');
    if (icon) icon.src = './assets/icons/music.svg';
}
