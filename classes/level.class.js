/** All objects of one level. */
class Level {
    /**
     * @param {object} parts the parts of the level
     * @param {Chicken[]} parts.enemies normal enemies
     * @param {Endboss} parts.boss end boss
     * @param {DrawableObject[]} parts.backgrounds background tiles, far to near
     * @param {Collectable[]} parts.coins coins
     * @param {Collectable[]} parts.bottles bottles lying on the ground
     */
    constructor({ enemies, boss, backgrounds, coins, bottles }) {
        this.enemies = enemies;
        this.boss = boss;
        this.backgrounds = backgrounds;
        this.coins = coins;
        this.bottles = bottles;
        this.endX = GAME.levelEnd;
    }
}
