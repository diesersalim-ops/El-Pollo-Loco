/** What a click on an element with data-action does. */
const ACTIONS = {
    start: startGame,
    restart: startGame,
    home: goHome,
    openHelp: openHelp,
    closeHelp: closeHelp,
    toggleMute: toggleMute,
    toggleFullscreen: toggleFullscreen,
};


/** Starts the page: sound, keyboard, buttons, orientation. Runs when all scripts are loaded. */
function initPage() {
    sound = new SoundManager();
    keyboard.bind();
    updateMuteButtons();
    document.addEventListener("click", handleClick);
    document.getElementById("helpDialog").addEventListener("click", handleDialogClick);
    document.querySelectorAll("[data-key]").forEach(bindTouchButton);
    document.querySelectorAll("[data-action='toggleFullscreen']").forEach(button => { button.hidden = !document.fullscreenEnabled; });
    window.matchMedia(GAME.portraitQuery).addEventListener("change", handleOrientation);
    document.addEventListener("visibilitychange", handleVisibility);
    fitView();
    window.addEventListener("resize", fitView);
}


/**
 * One click handler for all buttons with data-action.
 * @param {MouseEvent} event click event
 */
function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (button && ACTIONS[button.dataset.action]) ACTIONS[button.dataset.action]();
}


/**
 * A click on the dark area around the dialog closes it.
 * @param {MouseEvent} event click event on the dialog
 */
function handleDialogClick(event) {
    if (event.target === event.currentTarget) closeHelp();
}


/** Opens the help dialog (story and keys). */
function openHelp() {
    document.getElementById("helpDialog").showModal();
}


/** Closes the help dialog. */
function closeHelp() {
    document.getElementById("helpDialog").close();
}


/** Mute button: switches all sounds on or off. */
function toggleMute() {
    sound.setMuted(!sound.muted);
    updateMuteButtons();
}


/** Shows the mute state on all mute buttons. */
function updateMuteButtons() {
    document.querySelectorAll("[data-action='toggleMute']").forEach(button => {
        button.setAttribute("aria-pressed", String(sound.muted));
        button.dataset.muted = String(sound.muted);
    });
}


/** Full screen on or off. */
function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => false);
}


/**
 * A touch button works like a key: pressed while the finger is on it.
 * @param {HTMLButtonElement} button button with data-key (left, right, up or throw)
 */
function bindTouchButton(button) {
    const set = pressed => event => {
        event.preventDefault();
        keyboard[button.dataset.key] = pressed;
    };
    button.addEventListener("pointerdown", set(true));
    ["pointerup", "pointercancel", "pointerleave"].forEach(name => button.addEventListener(name, set(false)));
    button.addEventListener("contextmenu", event => event.preventDefault());
}


/**
 * The game pauses while the device is held upright (the page asks to turn it).
 * @param {MediaQueryListEvent} event orientation change
 */
function handleOrientation(event) {
    if (event.matches) pauseGame();
    else resumeGame();
}


/** The game pauses while the browser tab is in the background and continues when it is shown again. */
function handleVisibility() {
    if (document.hidden) pauseGame();
    else resumeGame();
}


document.addEventListener("DOMContentLoaded", initPage);
