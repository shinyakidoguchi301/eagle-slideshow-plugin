export async function getSelectedItems() {
    try {
        const items = await eagle.item.getSelected();
        console.log('選択アイテムを取得しました:', items);
        if (!Array.isArray(items)) {
            console.warn('選択アイテムは配列ではありません:', items);
            return [];
        }
        return items;
    } catch (error) {
        console.error('選択アイテムの取得に失敗:', error);
        return [];
    }
}

export async function updateItemRating(item, newRating) {
    try {
        item.star = newRating;
        await item.save();
        console.log('評価を保存しました:', newRating);
    } catch (error) {
        console.error('評価の保存に失敗:', error);
    }
}
