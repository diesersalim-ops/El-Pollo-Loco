/** Two chicken types (size and speed differ): they patrol around their start position. */
const CHICKEN_TYPES = {
    normal: { width: 124, height: 122, y: 531, speed: 1.1, offset: { top: 7, bottom: 12, left: 3, right: 4 } },
    small: { width: 106, height: 95, y: 555, speed: 1.9, offset: { top: 7, bottom: 10, left: 12, right: 13 } },
};


/** A normal enemy. Dies with one hit (jump from above or a bottle). */
class Chicken extends MovableObject {
    direction = -1;
    patrol = 260;


    /**
     * @param {number} x start position in the level
     * @param {"normal"|"small"} type which chicken
     */
    constructor(x, type) {
        super();
        const config = CHICKEN_TYPES[type];
        Object.assign(this, { x, originX: x, type, width: config.width, height: config.height, offset: config.offset });
        this.y = this.groundY = config.y;
        this.speed = config.speed;
        this.frames = FRAMES.chicken[type];
        this.loadImages([...this.frames.walk, ...this.frames.dead]);
        this.img = this.imageCache[this.frames.walk[0]];
    }


    /** One tick: walk to and fro, play the walk animation. */
    update() {
        if (this.isDead()) return;
        this.x += this.speed * this.direction;
        if (Math.abs(this.x - this.originX) > this.patrol) this.direction *= -1;
        this.otherDirection = this.direction > 0;
        this.show("walk", this.frames.walk, 8);
    }


    /** The chicken is defeated: it shows the dead image and does not move or hurt anymore. */
    die() {
        this.energy = 0;
        this.img = this.imageCache[this.frames.dead[0]];
    }
}
