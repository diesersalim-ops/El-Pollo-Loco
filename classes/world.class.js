/** The game world: runs the loop (fixed 60 ticks per second), checks hits and draws everything. */
class World {
    camera = 0;
    bottlesFlying = [];
    throwCooldown = 0;
    endTicks = 0;
    outcome = null;
    running = false;
    ended = false;
    loaded = false;
    accumulator = 0;
    lastTime = 0;
    noKeys = new Keyboard();


    /**
     * @param {HTMLCanvasElement} canvas the game canvas (1280 x 720)
     * @param {Keyboard} keyboard keys and touch buttons
     * @param {SoundManager} sound all sounds
     * @param {function("won"|"lost", number): void} onEnd called once when the game is over
     */
    constructor(canvas, keyboard, sound, onEnd) {
        Object.assign(this, { canvas, keyboard, sound, onEnd });
        this.ctx = canvas.getContext("2d");
        CLOCK.ticks = 0;
        this.level = createLevel1();
        this.character = new Character();
        this.createBars();
    }


    /** Creates the four status bars (health, coins, bottles, end boss). */
    createBars() {
        this.healthBar = new StatusBar(FRAMES.bars.health, 20, 10, 0.134);
        this.coinBar = new StatusBar(FRAMES.bars.coin, 20, 78, 0.15);
        this.bottleBar = new StatusBar(FRAMES.bars.bottle, 20, 146, 0.111);
        this.bossBar = new StatusBar(FRAMES.bars.boss, GAME.width - 258, 10, 0.141);
        this.updateBars();
    }


    /** Starts the loop. */
    start() {
        this.running = true;
        this.accumulator = 0;
        this.lastTime = performance.now();
        requestAnimationFrame(time => this.loop(time));
    }


    /** Stops the loop. */
    stop() {
        this.running = false;
    }


    /**
     * One animation frame: while images load it shows "Lädt ...", then it runs as many ticks as time has passed and draws.
     * @param {number} time time stamp of the frame
     */
    loop(time) {
        if (!this.running) return;
        if (this.assetsLoaded()) this.runTicks(time);
        else this.drawLoading();
        this.lastTime = time;
        requestAnimationFrame(next => this.loop(next));
    }


    /**
     * Runs the ticks that are due (fixed 60 per second) and draws.
     * @param {number} time time stamp of the frame
     */
    runTicks(time) {
        this.accumulator += Math.min(time - this.lastTime, 100);
        while (this.accumulator >= GAME.tickMs && this.running) {
            this.tick();
            this.accumulator -= GAME.tickMs;
        }
        this.draw();
    }


    /** @returns {boolean} true when all images are loaded (so no figure pops up late) */
    assetsLoaded() {
        if (this.loaded) return true;
        const bars = [this.healthBar, this.coinBar, this.bottleBar, this.bossBar];
        const all = [this.character, this.level.boss, ...this.level.enemies, ...this.level.coins, ...this.level.bottles, ...this.level.backgrounds, ...bars];
        const images = all.flatMap(object => [object.img, ...Object.values(object.imageCache)]);
        this.loaded = images.every(img => !img || img.complete);
        return this.loaded;
    }


    /** Waiting screen while the images load. */
    drawLoading() {
        this.ctx.fillStyle = GAME.colors.black;
        this.ctx.fillRect(0, 0, GAME.width, GAME.height);
        this.ctx.fillStyle = GAME.colors.cream;
        this.ctx.font = "64px Boogaloo, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Lädt ...", GAME.width / 2, GAME.height / 2);
        this.ctx.textAlign = "start";
    }


    /** One game step (1/60 second). */
    tick() {
        if (this.ended) return;
        CLOCK.ticks++;
        this.character.update(this.outcome ? this.noKeys : this.keyboard);
        this.level.enemies.forEach(enemy => enemy.update());
        this.level.boss.update(this.character);
        this.level.coins.forEach(coin => coin.update());
        this.updateBottles();
        this.checkCollisions();
        this.updateCamera();
        this.updateBars();
        this.updateSounds();
        this.checkEnd();
    }


    /** Cooldown, new throws, flying bottles; removes finished splashes. */
    updateBottles() {
        this.throwCooldown = Math.max(0, this.throwCooldown - 1);
        if (this.keyboard.throw && !this.outcome) this.throwBottle();
        this.bottlesFlying.forEach(bottle => bottle.update());
        this.bottlesFlying = this.bottlesFlying.filter(bottle => bottle.removeTicks < 18);
    }


    /** Throws a bottle in the direction Pepe looks, if he has one. */
    throwBottle() {
        const c = this.character;
        if (this.throwCooldown > 0 || c.bottles < 1 || c.isDead()) return;
        const direction = c.otherDirection ? -1 : 1;
        this.bottlesFlying.push(new ThrowableObject(direction > 0 ? c.x + 150 : c.x - 50, c.y + 230, direction));
        c.bottles--;
        c.wakeUp();
        this.throwCooldown = GAME.throwCooldown;
        this.sound.play("throw");
    }


    /** All hit checks of one tick. */
    checkCollisions() {
        this.checkEnemyContacts();
        this.checkBossContact();
        this.checkBottleHits();
        this.checkPickups();
    }


    /** Pepe touches chickens: a jump on top defeats them, a touch from the side hurts Pepe once per tick, a graze does nothing. */
    checkEnemyContacts() {
        const c = this.character;
        if (c.isDead()) return;
        const touched = this.level.enemies.filter(enemy => !enemy.isDead() && c.isColliding(enemy));
        const kinds = touched.map(enemy => this.contactKind(c, enemy));
        touched.forEach((enemy, i) => { if (kinds[i] === "stomp") this.stomp(enemy); });
        if (kinds.includes("hurt") && !kinds.includes("stomp")) this.hurtCharacter(GAME.chickenDamage);
    }


    /**
     * What kind of touch is this? Pepe must cover at least 30 % of the enemy's width, otherwise it is only a graze and nothing
     * happens (a jump beside the enemy). With enough overlap, feet in the upper part of the enemy are a stomp only while Pepe
     * is FALLING; while he is still rising (just jumped up beside the enemy) nothing happens, so an enemy never dies from a
     * jump that started next to it. Anything lower down is a hit from the side.
     * @param {Character} c the player
     * @param {Chicken} enemy the enemy
     * @returns {"stomp"|"graze"|"hurt"} kind of touch
     */
    contactKind(c, enemy) {
        const a = c.getBox(), b = enemy.getBox();
        const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        if (overlap < (b.right - b.left) * GAME.stompOverlap) return "graze";
        if (a.bottom >= b.top + (b.bottom - b.top) * GAME.stompZone) return "hurt";
        return c.speedY <= 0 ? "stomp" : "graze";
    }


    /**
     * Pepe defeats the enemy by jumping on it and bounces off.
     * @param {Chicken} enemy the defeated enemy
     */
    stomp(enemy) {
        enemy.die();
        this.character.speedY = 14;
        this.sound.play("chickenHit");
    }


    /**
     * Pepe loses energy (not during the short protection after a hit).
     * @param {number} damage energy to subtract
     */
    hurtCharacter(damage) {
        if (this.character.hit(damage)) this.sound.play("hurt");
    }


    /** The awake boss touches Pepe. */
    checkBossContact() {
        const boss = this.level.boss;
        if (boss.awake && !boss.isDead() && !this.character.isDead() && this.character.isColliding(boss)) this.hurtCharacter(boss.isDashing() ? GAME.bossDashDamage : GAME.bossDamage);
    }


    /** Flying bottles hit enemies or the boss. */
    checkBottleHits() {
        for (const bottle of this.bottlesFlying) {
            const target = bottle.splashed ? null : this.findTarget(bottle);
            if (target) this.hitWithBottle(bottle, target);
        }
    }


    /**
     * @param {ThrowableObject} bottle a flying bottle
     * @returns {MovableObject|undefined} the first living enemy it touches
     */
    findTarget(bottle) {
        const boss = this.level.boss;
        const targets = [...this.level.enemies.filter(enemy => !enemy.isDead()), ...(boss.isDead() ? [] : [boss])];
        return targets.find(target => bottle.isColliding(target));
    }


    /**
     * The bottle breaks on the target: a chicken dies, the boss loses energy.
     * @param {ThrowableObject} bottle the bottle
     * @param {Chicken|Endboss} target the target
     */
    hitWithBottle(bottle, target) {
        bottle.splash();
        this.sound.play("splash");
        if (target instanceof Endboss) {
            target.awake = true;
            if (target.hit(GAME.bossBottleDamage)) this.sound.play("bossHit");
            return;
        }
        target.die();
        this.sound.play("chickenHit");
    }


    /** Pepe picks up coins and bottles (bottles only up to the maximum he can carry). */
    checkPickups() {
        const c = this.character;
        this.level.coins = this.collect(this.level.coins, () => true, () => { c.coins++; this.sound.play("coin"); });
        this.level.bottles = this.collect(this.level.bottles, () => c.bottles < GAME.bottleMax, () => { c.bottles++; this.sound.play("bottleCollect"); }, c.groundOffset);
    }


    /**
     * @param {Collectable[]} list things lying in the level
     * @param {function(): boolean} canCollect true when Pepe may take one
     * @param {function(): void} onCollect what happens for each thing taken
     * @param {{top: number, bottom: number, left: number, right: number}} [offset] Pepe's empty borders for this touch
     * @returns {Collectable[]} the things that are still there
     */
    collect(list, canCollect, onCollect, offset) {
        return list.filter(item => {
            const taken = !this.character.isDead() && canCollect() && this.character.isColliding(item, offset);
            if (taken) onCollect();
            return !taken;
        });
    }


    /** The view got wider or narrower: the boss bar stays at the right edge. */
    fitBars() {
        this.bossBar.x = GAME.width - 258;
    }


    /** The camera follows Pepe but stays inside the level. */
    updateCamera() {
        const farthest = -(GAME.levelEnd - GAME.width);
        this.camera = Math.min(0, Math.max(farthest, -this.character.x + 200));
    }


    /** Sets the status bars from the current values. */
    updateBars() {
        const c = this.character;
        this.healthBar.setPercent(c.energy);
        this.coinBar.setPercent(c.coins * 100 / GAME.coinsTotal, `${c.coins}`);
        this.bottleBar.setPercent(c.bottles * 100 / GAME.bottleMax, `${c.bottles}`);
        this.bossBar.setPercent(this.level.boss.energy);
    }


    /** Jump sound, snoring while Pepe sleeps, alarm call of the boss. */
    updateSounds() {
        if (this.character.jumped) this.sound.play("jump");
        this.sound.toggle("snore", this.character.animName === "sleep");
        if (this.level.boss.alertTicks === 1) this.sound.play("bossAlert");
    }


    /** Checks win or loss and ends the game a moment after it. */
    checkEnd() {
        if (!this.outcome) this.outcome = this.findOutcome();
        if (!this.outcome) return;
        if (++this.endTicks === GAME.endDelay) {
            this.running = false;
            this.ended = true;
            this.onEnd(this.outcome, this.character.coins);
        }
    }


    /** @returns {"won"|"lost"|null} how the game ended (null = still running) */
    findOutcome() {
        if (this.character.isDeadFinished()) return "lost";
        return this.level.boss.deadTicks > 40 ? "won" : null;
    }


    /** Draws one picture: world with camera, then the status bars on top. */
    draw() {
        this.ctx.clearRect(0, 0, GAME.width, GAME.height);
        this.ctx.save();
        this.ctx.translate(this.camera, 0);
        const lists = [this.level.backgrounds, this.level.bottles, this.level.coins, this.level.enemies, [this.level.boss], this.bottlesFlying, [this.character]];
        lists.forEach(list => list.forEach(object => object.draw(this.ctx)));
        this.ctx.restore();
        [this.healthBar, this.coinBar, this.bottleBar].forEach(bar => bar.draw(this.ctx));
        if (this.level.boss.awake) this.bossBar.draw(this.ctx);
    }


    /** @returns {object} readable snapshot for the tests (positions, energy, animation ...) */
    getState() {
        const c = this.character, boss = this.level.boss;
        return {
            outcome: this.outcome, ticks: CLOCK.ticks, camera: this.camera, bottlesFlying: this.bottlesFlying.length,
            coinsLeft: this.level.coins.length, bottlesLeft: this.level.bottles.length, sound: this.sound.getState(),
            character: { x: c.x, y: c.y, energy: c.energy, coins: c.coins, bottles: c.bottles, animation: c.animName, idleTicks: c.idleTicks, dead: c.isDead(), box: c.getBox() },
            boss: { x: boss.x, energy: boss.energy, awake: boss.awake, animation: boss.animName, dead: boss.isDead() },
            enemies: this.level.enemies.map(enemy => ({ type: enemy.type, x: enemy.x, dead: enemy.isDead(), box: enemy.getBox() })),
        };
    }
}
