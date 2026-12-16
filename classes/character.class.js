/** The player: Pepe. Walks, jumps, sleeps when nothing happens, collects coins and bottles. */
class Character extends MovableObject {
    width = 220;
    height = 432;
    speed = GAME.characterSpeed;
    offset = { top: 188, bottom: 12, left: 45, right: 50 };
    groundOffset = { top: 188, bottom: 12, left: 45, right: 60 };
    idleTicks = 0;
    coins = 0;
    bottles = 0;
    world = null;
    jumped = false;


    /** Creates Pepe at the start of the level and loads all his frames. */
    constructor() {
        super();
        this.groundY = GAME.feetY - 1167 * 0.36;
        this.x = 100;
        this.y = this.groundY;
        this.loadImage(FRAMES.character.idle[0]);
        Object.values(FRAMES.character).forEach(frames => this.loadImages(frames));
    }


    /**
     * One tick: input, movement, gravity, animation.
     * @param {Keyboard} keys the pressed keys
     */
    update(keys) {
        this.jumped = false;
        if (this.isDead()) return this.updateDead();
        const moving = this.handleMove(keys);
        this.handleJump(keys);
        this.applyGravity();
        this.idleTicks = moving || this.isAboveGround() || this.isHurt() ? 0 : this.idleTicks + 1;
        this.animate(moving);
    }


    /** A dead character does not move. It only falls to the ground and plays the dead animation. */
    updateDead() {
        this.applyGravity();
        this.setAnimation("dead");
        this.playOnce(FRAMES.character.dead, 10);
    }


    /**
     * Walks left or right inside the level.
     * @param {Keyboard} keys the pressed keys
     * @returns {boolean} true when the character moved
     */
    handleMove(keys) {
        const right = keys.right && !keys.left && this.x < GAME.levelEnd - this.width;
        const left = keys.left && !keys.right && this.x > -200;
        if (right) this.x += this.speed;
        if (left) this.x -= this.speed;
        if (right || left) this.otherDirection = left;
        return right || left;
    }


    /**
     * Starts a jump from the ground.
     * @param {Keyboard} keys the pressed keys
     */
    handleJump(keys) {
        if (!keys.up || this.isAboveGround()) return;
        this.speedY = GAME.jumpSpeed;
        this.jumped = true;
    }


    /**
     * Chooses the animation: hurt, jump, walk, idle or sleep.
     * @param {boolean} moving true when the character walks
     */
    animate(moving) {
        if (this.isHurt()) return this.show("hurt", FRAMES.character.hurt, 8);
        if (this.isAboveGround()) return this.showJump();
        if (moving) return this.show("walk", FRAMES.character.walk, 6);
        const asleep = this.idleTicks > GAME.sleepTicks;
        this.show(asleep ? "sleep" : "idle", asleep ? FRAMES.character.sleep : FRAMES.character.idle, 10);
    }


    /** Jump animation: plays once during the jump and stays on the last frame until Pepe lands. */
    showJump() {
        this.setAnimation("jump");
        this.playOnce(FRAMES.character.jump, 5);
    }


    /** @returns {boolean} true when the dead animation finished */
    isDeadFinished() {
        return this.isDead() && this.animTick > FRAMES.character.dead.length * 10;
    }


    /** Counts as activity: the character does not fall asleep. */
    wakeUp() {
        this.idleTicks = 0;
    }
}
