/** The end boss: waits, wakes up when Pepe comes close, walks toward him, dashes at him from a distance and attacks. */
class Endboss extends MovableObject {
    width = 345;
    height = 402;
    offset = { top: 70, bottom: 32, left: 24, right: 12 };
    awake = false;
    alertTicks = 0;
    deadTicks = 0;
    dashPhase = "none";
    dashTicks = 0;
    dashPause = 120;
    dashDirection = 1;


    /**
     * @param {number} x start position in the level
     */
    constructor(x) {
        super();
        this.x = x;
        this.y = this.groundY = GAME.feetY - 1121 * 0.33;
        this.invulnerableTicks = 30;
        this.loadImage(FRAMES.boss.walk[0]);
        Object.values(FRAMES.boss).forEach(frames => this.loadImages(frames));
    }


    /**
     * One tick of the boss.
     * @param {Character} character the player
     */
    update(character) {
        if (this.isDead()) return this.updateDead();
        if (this.isHurt() && this.dashPhase === "none") return this.show("hurt", FRAMES.boss.hurt, 10);
        if (!this.awake) return this.checkWake(character);
        if (this.alertTicks < FRAMES.boss.alert.length * 7) return this.alert();
        if (character.isDead()) return this.show("walk", FRAMES.boss.walk, 14);
        if (this.dashPhase !== "none") return this.updateDash();
        this.chase(character);
    }


    /** Plays the dead animation once and counts the ticks afterwards. */
    updateDead() {
        this.setAnimation("dead");
        this.playOnce(FRAMES.boss.dead, 12);
        this.deadTicks++;
    }


    /**
     * The boss wakes up when Pepe is close.
     * @param {Character} character the player
     */
    checkWake(character) {
        this.awake = Math.abs(character.x - this.x) < GAME.bossWakeDistance;
        this.img = this.imageCache[FRAMES.boss.walk[0]];
    }


    /** Alert animation before the boss starts to walk. */
    alert() {
        this.setAnimation("alert");
        this.playAnimation(FRAMES.boss.alert, 7);
        this.alertTicks++;
    }


    /**
     * Walks toward the character, lunges when close.
     * @param {Character} character the player
     */
    chase(character) {
        const distance = character.x - this.x;
        this.dashPause = Math.max(0, this.dashPause - 1);
        if (this.canDash(distance)) return this.startDash(distance);
        const close = Math.abs(distance) < 260;
        this.otherDirection = distance > 0;
        this.moveBy(Math.sign(distance) * (close ? GAME.bossLungeSpeed : GAME.bossSpeed));
        if (close) this.show("attack", FRAMES.boss.attack, 6);
        else this.show("walk", FRAMES.boss.walk, 10);
    }


    /**
     * Moves the boss, but never out of the level.
     * @param {number} dx pixels to move (negative = left)
     */
    moveBy(dx) {
        this.x = Math.min(Math.max(this.x + dx, 0), GAME.levelEnd - this.width);
    }


    /**
     * A dash starts when the pause is over and Pepe is at a medium distance (not yet close enough for the normal attack).
     * @param {number} distance Pepe's x minus the boss's x
     * @returns {boolean} true if the boss dashes now
     */
    canDash(distance) {
        const d = Math.abs(distance);
        return this.dashPause <= 0 && d >= GAME.bossDashMin && d <= GAME.bossDashMax;
    }


    /**
     * Starts the warning phase: the boss stops, faces Pepe and roars, then dashes in this direction.
     * @param {number} distance Pepe's x minus the boss's x
     */
    startDash(distance) {
        this.dashPhase = "windup";
        this.dashTicks = 0;
        this.dashDirection = Math.sign(distance);
        this.otherDirection = distance > 0;
        this.setAnimation("alert");
    }


    /** One tick of a dash: warning, dash, rest. */
    updateDash() {
        this.dashTicks++;
        if (this.dashPhase === "windup") this.windup();
        else if (this.dashPhase === "dash") this.dash();
        else this.rest();
    }


    /** Warning: the boss stands still and roars, so Pepe can step back. */
    windup() {
        this.show("alert", FRAMES.boss.alert, 7);
        if (this.dashTicks >= GAME.bossWindupTicks) this.nextPhase("dash");
    }


    /** The boss rushes forward in a straight line. */
    dash() {
        this.moveBy(this.dashDirection * GAME.bossDashSpeed);
        this.show("attack", FRAMES.boss.attack, 4);
        if (this.dashTicks >= GAME.bossDashTicks) this.nextPhase("rest");
    }


    /** After the dash the boss stands still for a sec. */
    rest() {
        this.img = this.imageCache[FRAMES.boss.walk[0]];
        if (this.dashTicks >= GAME.bossRestTicks) this.endDash();
    }


    /**
     * @param {"dash"|"rest"} phase the next phase
     */
    nextPhase(phase) {
        this.dashPhase = phase;
        this.dashTicks = 0;
    }


    /** The dash is over: wait before the next one. */
    endDash() {
        this.dashPhase = "none";
        this.dashTicks = 0;
        this.dashPause = GAME.bossDashPause;
    }


    /** @returns {boolean} true while the boss rushes forward (touching him then hurts more) */
    isDashing() {
        return this.dashPhase === "dash";
    }
}
