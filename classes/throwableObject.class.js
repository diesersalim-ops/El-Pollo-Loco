/** A salsa bottle that Pepe throws. Spins in the air and splashes on an enemy or on the ground. */
class ThrowableObject extends MovableObject {
    width = 120;
    height = 120;
    offset = { top: 23, bottom: 14, left: 53, right: 22 };
    splashed = false;
    removeTicks = 0;


    /**
     * @param {number} x start position
     * @param {number} y start position
     * @param {number} direction 1 = right, -1 = left
     */
    constructor(x, y, direction) {
        super();
        this.x = x;
        this.y = y;
        this.groundY = GAME.feetY - 354 * 0.3;
        this.direction = direction;
        this.speedY = GAME.throwSpeedY;
        this.acceleration = GAME.throwGravity;
        this.loadImages([...FRAMES.bottle.rotation, ...FRAMES.bottle.splash]);
        this.img = this.imageCache[FRAMES.bottle.rotation[0]];
    }


    /** One tick: fly (or play the splash). */
    update() {
        if (this.splashed) return this.updateSplash();
        this.x += GAME.throwSpeedX * this.direction;
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
        this.playAnimation(FRAMES.bottle.rotation, 4);
        if (this.y >= this.groundY) this.splash();
    }


    /** The bottle breaks: splash animation, then it can be removed. */
    splash() {
        this.splashed = true;
        this.animTick = 0;
        this.width = 157;
    }


    /** Plays the splash animation once and counts the ticks. */
    updateSplash() {
        this.playOnce(FRAMES.bottle.splash, 3);
        this.removeTicks++;
    }
}
