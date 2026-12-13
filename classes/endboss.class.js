/** The end boss: waits, wakes up when Pepe comes close, walks toward him and attacks. */
class Endboss extends MovableObject {
    width = 345;
    height = 402;
    offset = { top: 70, bottom: 32, left: 24, right: 12 };
    awake = false;
    alertTicks = 0;
    deadTicks = 0;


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
        if (this.isHurt()) return this.show("hurt", FRAMES.boss.hurt, 10);
        if (!this.awake) return this.checkWake(character);
        if (this.alertTicks < FRAMES.boss.alert.length * 7) return this.alert();
        if (character.isDead()) return this.show("walk", FRAMES.boss.walk, 14);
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
        const close = Math.abs(distance) < 260;
        this.otherDirection = distance > 0;
        this.x += Math.sign(distance) * (close ? 3.2 : 1.8);
        if (close) this.show("attack", FRAMES.boss.attack, 6);
        else this.show("walk", FRAMES.boss.walk, 10);
    }
}
