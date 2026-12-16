/**
 * Fixed game values. One tick is 1/60 second. All timings are counted in ticks,
 * so the game runs at the same speed on every screen (60 Hz, 120 Hz, ...).
 */
const GAME = {
    width: 1280,
    height: 720,
    minAspect: 16 / 9,
    maxAspect: 21 / 9,
    feetY: 640,
    tickMs: 1000 / 60,
    levelEnd: 9600,
    characterSpeed: 5,
    jumpSpeed: 24,
    gravity: 1,
    energy: 100,
    hurtTicks: 40,
    invulnerableTicks: 60,
    sleepTicks: 600,
    chickenDamage: 20,
    bossDamage: 25,
    bossBottleDamage: 16.7,
    bossSpeed: 2.4,
    bossLungeSpeed: 4.1,
    bossDashSpeed: 12,
    bossDashTicks: 36,
    bossWindupTicks: 50,
    bossRestTicks: 50,
    bossDashPause: 210,
    bossDashDamage: 30,
    bossDashMin: 300,
    bossDashMax: 650,
    stompZone: 0.6,
    stompOverlap: 0.3,
    throwSpeedX: 14,
    throwSpeedY: 2,
    throwGravity: 0.25,
    bottleMax: 5,
    coinsTotal: 10,
    throwCooldown: 60,
    endDelay: 90,
    bossWakeDistance: 800,
    storageKeyMuted: "eplMuted",
    portraitQuery: "(orientation: portrait) and ((pointer: coarse) or (max-width: 600px))",
    colors: { black: "#000000", cream: "#fff4d6", white: "#ffffff", brown: "#7a2a0a" },
};

/** Shared clock of the running game (ticks since the start). */
const CLOCK = { ticks: 0 };


/**
 * Builds the file names of numbered frames, e.g. W-21.png ... W-26.png.
 * @param {string} prefix path and start of the file name
 * @param {number} from first number
 * @param {number} to last number
 * @param {string} [suffix] text between the number and ".png"
 * @returns {string[]} list of image paths
 */
function framePaths(prefix, from, to, suffix = "") {
    const paths = [];
    for (let n = from; n <= to; n++) paths.push(`${prefix}${n}${suffix}.png`);
    return paths;
}
