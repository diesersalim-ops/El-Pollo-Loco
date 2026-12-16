/** The running game (null on the start page). */
let world = null;

/** Keys and touch buttons, shared by all games. */
const keyboard = new Keyboard();

/** All sounds (created once, so the mute state is kept). */
let sound = null;


/**
 * Shows one of the views: the start page, the game or the end screen (on top of the game).
 * @param {"start"|"game"|"end"} view name of the view
 */
function showView(view) {
    document.getElementById("startScreen").hidden = view !== "start";
    document.getElementById("gameScreen").hidden = view === "start";
    document.getElementById("endScreen").hidden = view !== "end";
    document.getElementById("app").dataset.view = view;
}


/**
 * Makes the game view as wide as the window allows (16:9 up to 21:9), so the canvas fills the window without stretching.
 * A wider view shows more of the level on the right; the height stays 720.
 */
function fitView() {
    const aspect = Math.min(GAME.maxAspect, Math.max(GAME.minAspect, window.innerWidth / window.innerHeight));
    const width = Math.round(GAME.height * aspect);
    document.documentElement.style.setProperty("--stage-aspect", String(width / GAME.height));
    if (width === GAME.width) return;
    GAME.width = width;
    document.getElementById("canvas").width = width;
    if (world) world.fitBars();
}


/** Starts a new game (also used for "play again": no page reload). */
function startGame() {
    stopGame();
    showView("game");
    world = new World(document.getElementById("canvas"), keyboard, sound, endGame);
    exposeTestHooks();
    sound.startMusic();
    world.start();
}


/** Stops the running game and all sounds. */
function stopGame() {
    if (world) world.stop();
    world = null;
    sound.stopAll();
    keyboard.reset();
}


/**
 * The game is over: sound, then the end screen with the buttons "play again" and "back to start".
 * @param {"won"|"lost"} outcome how the game ended
 * @param {number} coins collected coins
 */
function endGame(outcome, coins) {
    sound.stopAll();
    sound.play(outcome === "won" ? "win" : "lose");
    document.getElementById("endScreen").innerHTML = endscreenTemplate(outcome === "won", coins);
    showView("end");
}


/** Back to the start page. */
function goHome() {
    stopGame();
    showView("start");
}


/** Pauses the game (for example while the device is held upright). */
function pauseGame() {
    if (!world || world.outcome) return;
    world.stop();
    sound.toggle("music", false);
    sound.toggle("snore", false);
}


/** Continues a paused game. */
function resumeGame() {
    if (!world || world.outcome || world.running || isPortraitOnPhone()) return;
    world.start();
    if (sound.musicWanted) sound.playLoop("music");
}


/** @returns {boolean} true while a phone or tablet is held upright (the page asks to turn it) */
function isPortraitOnPhone() {
    return window.matchMedia(GAME.portraitQuery).matches;
}


/** Only with ?test=1 in the address: gives the browser tests access to the game (nothing is shown or logged). */
function exposeTestHooks() {
    if (!location.search.includes("test=1")) return;
    window.epl = { world, sound, keyboard, step: count => stepGame(count) };
}


/**
 * For the tests: stops the real loop and runs exact ticks.
 * @param {number} count number of ticks
 */
function stepGame(count) {
    world.running = false;
    for (let i = 0; i < count && !world.ended; i++) world.tick();
    world.draw();
}
