/**
 * HTML of the end screen (it depends on the result, so it is built here).
 * @param {boolean} won true = the player won
 * @param {number} coins collected coins
 * @returns {string} HTML for the end screen
 */
function endscreenTemplate(won, coins) {
    const image = won ? "img/screens/youWon.png" : "img/screens/gameOver.png";
    const alt = won ? "Gewonnen!" : "Game Over";
    return `
        <div class="end__box end__box--${won ? "won" : "lost"}">
            <img class="end__image" src="${image}" alt="${alt}">
            ${won ? `<p class="end__text">Münzen: ${coins} von ${GAME.coinsTotal}</p>` : ""}
            <div class="end__buttons">
                <button class="button button--primary" data-action="restart">Nochmal spielen</button>
                <button class="button" data-action="home">Zurück zum Start</button>
            </div>
        </div>`;
}
