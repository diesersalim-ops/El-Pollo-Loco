/** Base class for everything that moves, falls, can be hurt and plays frame animations. */
class MovableObject extends DrawableObject {
    speed = 0;
    speedY = 0;
    acceleration = GAME.gravity;
    energy = GAME.energy;
    lastHit = -1000;
    invulnerableTicks = GAME.invulnerableTicks;
    groundY = 0;
    animName = "";
    animTick = 0;


    /** Gravity for one tick: rises while speedY is positive, lands on groundY. */
    applyGravity() {
        if (!this.isAboveGround() && this.speedY <= 0) {
            this.y = this.groundY;
            this.speedY = 0;
            return;
        }
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
        if (this.y > this.groundY) this.y = this.groundY;
    }


    /** @returns {boolean} true while the object is in the air */
    isAboveGround() {
        return this.y < this.groundY;
    }


    /** @returns {boolean} true while the object falls down */
    isFalling() {
        return this.speedY < 0 && this.isAboveGround();
    }


    /**
     * Do the hit boxes of both objects overlap?
     * @param {DrawableObject} other the other object
     * @param {{top: number, bottom: number, left: number, right: number}} [offset] own empty borders (default: the normal ones)
     * @returns {boolean} true when they touch
     */
    isColliding(other, offset = this.offset) {
        const a = this.getBox(offset), b = other.getBox();
        return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
    }


    /**
     * Takes damage, unless the object was hit a moment ago.
     * @param {number} damage energy to subtract
     * @returns {boolean} true when the hit counted
     */
    hit(damage) {
        if (CLOCK.ticks - this.lastHit < this.invulnerableTicks) return false;
        this.energy = Math.max(0, this.energy - damage);
        this.lastHit = CLOCK.ticks;
        return true;
    }


    /** @returns {boolean} true during the hurt animation */
    isHurt() {
        return CLOCK.ticks - this.lastHit < GAME.hurtTicks;
    }


    /** @returns {boolean} true when no energy is left */
    isDead() {
        return this.energy <= 0;
    }


    /**
     * Switches the animation. A new animation starts with its first frame.
     * @param {string} name name of the animation
     */
    setAnimation(name) {
        if (this.animName === name) return;
        this.animName = name;
        this.animTick = 0;
    }


    /**
     * Plays frames in a loop.
     * @param {string[]} paths frames
     * @param {number} ticksPerFrame ticks one frame stays visible
     */
    playAnimation(paths, ticksPerFrame) {
        const i = Math.floor(this.animTick++ / ticksPerFrame) % paths.length;
        this.img = this.imageCache[paths[i]];
    }


    /**
     * Plays frames once and stays on the last frame.
     * @param {string[]} paths frames
     * @param {number} ticksPerFrame ticks one frame stays visible
     * @returns {boolean} true when the last frame is shown
     */
    playOnce(paths, ticksPerFrame) {
        const i = Math.min(Math.floor(this.animTick++ / ticksPerFrame), paths.length - 1);
        this.img = this.imageCache[paths[i]];
        return i === paths.length - 1;
    }


    /**
     * Starts an animation (if new) and plays it in a loop.
     * @param {string} name name of the animation
     * @param {string[]} paths frames
     * @param {number} ticksPerFrame ticks one frame stays visible
     */
    show(name, paths, ticksPerFrame) {
        this.setAnimation(name);
        this.playAnimation(paths, ticksPerFrame);
    }
}
