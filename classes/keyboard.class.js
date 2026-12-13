/** Which keys or touch buttons are pressed right now. Keys and touch buttons set the same flags. */
class Keyboard {
    left = false;
    right = false;
    up = false;
    throw = false;
    /** event.code names the physical key, so it works with every keyboard layout (event.keyCode is deprecated). */
    #map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", Space: "up", KeyD: "throw" };


    /** Starts listening to the keyboard. */
    bind() {
        window.addEventListener("keydown", event => this.handleKey(event, true));
        window.addEventListener("keyup", event => this.handleKey(event, false));
        window.addEventListener("blur", () => this.reset());
    }


    /**
     * Sets or clears a flag for a key.
     * @param {KeyboardEvent} event the key event
     * @param {boolean} pressed true on key down
     */
    handleKey(event, pressed) {
        const name = this.#map[event.code];
        if (!name) return;
        if (event.code !== "KeyD") event.preventDefault();
        this[name] = pressed;
    }


    /** Releases all keys (for example when the window loses the focus). */
    reset() {
        this.left = this.right = this.up = this.throw = false;
    }
}
