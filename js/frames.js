/** All animation frames and status bar images of the game (file paths). */
const FRAMES = {
    character: {
        idle: framePaths("img/2_character_pepe/1_idle/idle/I-", 1, 10),
        sleep: framePaths("img/2_character_pepe/1_idle/long_idle/I-", 11, 20),
        walk: framePaths("img/2_character_pepe/2_walk/W-", 21, 26),
        jump: framePaths("img/2_character_pepe/3_jump/J-", 31, 39),
        hurt: framePaths("img/2_character_pepe/4_hurt/H-", 41, 43),
        dead: framePaths("img/2_character_pepe/5_dead/D-", 51, 57),
    },
    chicken: {
        normal: {
            walk: framePaths("img/3_enemies_chicken/chicken_normal/1_walk/", 1, 3, "_w"),
            dead: ["img/3_enemies_chicken/chicken_normal/2_dead/dead.png"],
        },
        small: {
            walk: framePaths("img/3_enemies_chicken/chicken_small/1_walk/", 1, 3, "_w"),
            dead: ["img/3_enemies_chicken/chicken_small/2_dead/dead.png"],
        },
    },
    boss: {
        walk: framePaths("img/4_enemie_boss_chicken/1_walk/G", 1, 4),
        alert: framePaths("img/4_enemie_boss_chicken/2_alert/G", 5, 12),
        attack: framePaths("img/4_enemie_boss_chicken/3_attack/G", 13, 20),
        hurt: framePaths("img/4_enemie_boss_chicken/4_hurt/G", 21, 23),
        dead: framePaths("img/4_enemie_boss_chicken/5_dead/G", 24, 26),
    },
    bottle: {
        rotation: framePaths("img/6_salsa_bottle/bottle_rotation/", 1, 4, "_bottle_rotation"),
        splash: framePaths("img/6_salsa_bottle/bottle_rotation/bottle_splash/", 1, 6, "_bottle_splash"),
        ground: ["img/6_salsa_bottle/1_salsa_bottle_on_ground.png", "img/6_salsa_bottle/2_salsa_bottle_on_ground.png"],
    },
    coin: ["img/8_coin/coin_1.png", "img/8_coin/coin_2.png"],
    layers: {
        air: "img/5_background/layers/air.png",
        clouds: ["img/5_background/layers/4_clouds/1.png", "img/5_background/layers/4_clouds/2.png"],
        third: ["img/5_background/layers/3_third_layer/1.png", "img/5_background/layers/3_third_layer/2.png"],
        second: ["img/5_background/layers/2_second_layer/1.png", "img/5_background/layers/2_second_layer/2.png"],
        first: ["img/5_background/layers/1_first_layer/1.png", "img/5_background/layers/1_first_layer/2.png"],
    },
    bars: {
        health: percentPaths("img/7_statusbars/1_statusbar/2_statusbar_health/green/"),
        coin: percentPaths("img/7_statusbars/1_statusbar/1_statusbar_coin/orange/"),
        bottle: percentPaths("img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/"),
        boss: [0, 20, 40, 60, 80, 100].map(p => `img/7_statusbars/2_statusbar_endboss/green/green${p}.png`),
    },
};


/**
 * Status bar images named 0.png, 20.png ... 100.png.
 * @param {string} folder folder with the six images
 * @returns {string[]} six paths, index = percent / 20
 */
function percentPaths(folder) {
    return [0, 20, 40, 60, 80, 100].map(p => `${folder}${p}.png`);
}
