/** Coins and bottles lying in the level. Pepe collects them by touching them. */
class Collectable extends DrawableObject {
    /**
     * @param {"coin"|"bottle"} type what it is
     * @param {number} x position in the level
     * @param {number} centerY height of the middle of a coin (bottles lie on the ground)
     */
    constructor(type, x, centerY) {
        super();
        this.type = type;
        this.x = x;
        this.frames = type === "coin" ? FRAMES.coin : FRAMES.bottle.ground;
        this.loadImages(this.frames);
        this.setSize(centerY);
        this.img = this.imageCache[this.frames[Math.floor(x) % this.frames.length]];
    }


    /**
     * Sets size, position and hit box (the images have empty borders).
     * @param {number} centerY height of the middle of a coin
     */
    setSize(centerY) {
        const coin = this.type === "coin";
        this.width = this.height = coin ? 240 : 120;
        this.y = coin ? centerY - 120 : GAME.feetY - 354 * 0.3;
        this.offset = coin ? { top: 84, bottom: 85, left: 83, right: 84 } : { top: 23, bottom: 14, left: 53, right: 22 };
    }


    /** Coins glitter: two images alternate. */
    update() {
        if (this.type !== "coin") return;
        this.img = this.imageCache[this.frames[Math.floor(CLOCK.ticks / 14) % 2]];
    }
}
