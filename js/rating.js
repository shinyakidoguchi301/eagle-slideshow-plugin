export function setupRating(images, onRatingChange) {
    const ratingContainer = document.getElementById('rating');
    let ratingHideTimeout;

    function updateRating(index) {
        const rating = images[index].star || 0;
        const stars = ratingContainer.querySelectorAll('span');

        stars.forEach((star, i) => {
            star.textContent = i < rating ? '★' : '☆';
            star.onclick = () => {
                const newRating = i + 1;
                images[index].star = newRating;
                if (onRatingChange) onRatingChange(index, newRating);
                updateRating(index);
            };
        });

        clearTimeout(ratingHideTimeout);
        ratingContainer.style.opacity = '1';
        ratingHideTimeout = setTimeout(() => {
            ratingContainer.style.opacity = '0';
        }, 3000);
    }

    return { updateRating };
}
