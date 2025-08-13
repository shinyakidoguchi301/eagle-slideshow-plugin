import { getSelectedItems, updateItemRating } from './eagle-api.js';
import { setupSlideshowUI } from './ui-controller.js';
import { setupRating } from './rating.js';
import { applySelectedAnimations, resetAllEffects } from './effects/animation-controller.js';

document.addEventListener('DOMContentLoaded', () => {
    const slideshowImage = document.getElementById('slideshow-image');
    const musicButton = document.getElementById('music-button');
    const backgroundMusic = document.getElementById('background-music');
    const musicIcon = musicButton.querySelector('img');
    const animationIconButton = document.getElementById('animation-icon-button');
    const animationMenuContainer = document.getElementById('animation-menu-container');
    const animationCheckboxes = document.querySelectorAll('#animation-checkbox-group input[type="checkbox"]');

    window.selectedEffects = [];

    // 音楽再生ボタンの切り替え
    musicButton.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(err => console.error('再生エラー:', err));
            musicIcon.src = './assets/icons/pause.svg';
        } else {
            backgroundMusic.pause();
            musicIcon.src = './assets/icons/music.svg';
        }
    });

    // 初期アイコン設定
    musicIcon.src = backgroundMusic.paused
        ? './assets/icons/music.svg'
        : './assets/icons/pause.svg';

    // アニメーションメニュー表示切り替え（クリックで保持）
    animationIconButton.addEventListener('click', () => {
        animationMenuContainer.classList.toggle('active');
        console.log('[DEBUG] Animation menu button clicked');
    });

    // アニメーション選択（複数同時）
    animationCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            window.selectedEffects = Array.from(animationCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            console.log('[DEBUG] Selected animation effects:', window.selectedEffects);

            resetAllEffects(slideshowImage);
            applySelectedAnimations(slideshowImage, window.selectedEffects, window.selectedImages || []);
        });
    });
});

// Eagle plugin initialization
eagle.onPluginCreate(async () => {
    const items = await getSelectedItems();
    if (items.length === 0) {
        alert('画像が選択されていません。');
        return;
    }

    window.selectedImages = items;

    const ratingController = setupRating(items, async (index, rating) => {
        await updateItemRating(items[index], rating);
    });

    setupSlideshowUI({
        images: items,
        onRatingChange: async (index, rating) => {
            await updateItemRating(items[index], rating);
        },
        onClose: () => console.log('スライドショーを終了しました'),
        onImageChange: (index) => {
            console.log('[DEBUG] 表示中の画像インデックス:', index);
            ratingController.updateRating(index);

            const slideshowImage = document.getElementById('slideshow-image');
            console.log('[DEBUG] onImageChange - selectedEffects:', window.selectedEffects);

            resetAllEffects(slideshowImage);
            applySelectedAnimations(slideshowImage, window.selectedEffects, window.selectedImages || []);
        }
    });

    // 初期アニメーション（任意）
    const slideshowImage = document.getElementById('slideshow-image');
    applySelectedAnimations(slideshowImage, window.selectedEffects, items);
});

// Eagle lifecycle events
eagle.onPluginShow(() => console.log('eagle.onPluginShow'));
eagle.onPluginHide(() => console.log('eagle.onPluginHide'));
eagle.onPluginBeforeExit(() => console.log('eagle.onPluginBeforeExit'));
