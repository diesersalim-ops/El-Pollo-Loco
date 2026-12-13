/** Start positions of the enemies: [x, type]. The first one is more than 1000 px away from the start. */
const LEVEL1_ENEMIES = [[1300, "normal"], [1850, "small"], [2400, "normal"], [2950, "small"], [3500, "normal"], [4050, "small"], [4600, "normal"], [5150, "small"], [5700, "normal"], [6250, "small"], [6800, "normal"], [7350, "small"]];

/** Coins: [x, height of the middle]. Some hang high, so Pepe has to jump. */
const LEVEL1_COINS = [[800, 480], [1700, 350], [1760, 330], [2900, 480], [3800, 350], [4400, 480], [5300, 350], [5360, 330], [6500, 480], [7200, 350]];

/** Bottles on the ground (x). */
const LEVEL1_BOTTLES = [700, 1100, 2100, 3200, 4200, 5000, 5900, 6600, 7300, 7600, 7800, 8000, 8150, 8300];


/**
 * Background of one layer: tiles of 1280 px with two alternating images, so there are no gaps.
 * @param {string[]|string} images one image or two alternating images
 * @returns {DrawableObject[]} tiles from x = -1280 to the end of the level
 */
function createLayer(images) {
    const tiles = [];
    for (let i = -1; i <= GAME.levelEnd / 1280 + 1; i++) {
        const tile = new DrawableObject();
        const path = Array.isArray(images) ? images[Math.abs(i) % 2] : images;
        Object.assign(tile, { x: i * 1280, y: 0, width: 1281, height: GAME.height });
        tile.loadImage(path);
        tiles.push(tile);
    }
    return tiles;
}


/** @returns {DrawableObject[]} all background tiles, far to near */
function createBackgrounds() {
    const l = FRAMES.layers;
    return [l.air, l.clouds, l.third, l.second, l.first].flatMap(createLayer);
}


/** @returns {Level} a new level 1 (new objects every time, so a restart starts fresh) */
function createLevel1() {
    return new Level({
        enemies: LEVEL1_ENEMIES.map(([x, type]) => new Chicken(x, type)),
        boss: new Endboss(8600),
        backgrounds: createBackgrounds(),
        coins: LEVEL1_COINS.map(([x, y]) => new Collectable("coin", x, y)),
        bottles: LEVEL1_BOTTLES.map(x => new Collectable("bottle", x, 0)),
    });
}
