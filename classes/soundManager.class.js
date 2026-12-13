/** All sound files and their volume. The same names are used by the game code. */
const SOUND_FILES = {
    music: { file: "audio/music.wav", volume: 0.25, loop: true },
    snore: { file: "audio/snore.wav", volume: 0.5, loop: true },
    jump: { file: "audio/jump.wav", volume: 0.4 },
    coin: { file: "audio/coin.wav", volume: 0.5 },
    bottleCollect: { file: "audio/bottleCollect.wav", volume: 0.5 },
    throw: { file: "audio/throw.wav", volume: 0.5 },
    splash: { file: "audio/splash.wav", volume: 0.5 },
    chickenHit: { file: "audio/chickenHit.wav", volume: 0.5 },
    hurt: { file: "audio/hurt.wav", volume: 0.5 },
    bossHit: { file: "audio/bossHit.wav", volume: 0.5 },
    bossAlert: { file: "audio/bossAlert.wav", volume: 0.5 },
    win: { file: "audio/win.wav", volume: 0.5 },
    lose: { file: "audio/lose.wav", volume: 0.5 },
};


/** Plays sounds and music. One mute switch stops everything; the choice is saved in the Local Storage. */
class SoundManager {
    sounds = {};
    musicWanted = false;
    muted = false;


    /** Creates one audio element per sound and restores the saved mute state. */
    constructor() {
        Object.entries(SOUND_FILES).forEach(([name, config]) => {
            const audio = new Audio(config.file);
            Object.assign(audio, { volume: config.volume, loop: !!config.loop, preload: "auto" });
            this.sounds[name] = audio;
        });
        this.muted = this.readMuted();
        this.apply();
    }


    /** @returns {boolean} the saved mute state (false when the storage is not available) */
    readMuted() {
        try {
            return localStorage.getItem(GAME.storageKeyMuted) === "1";
        } catch {
            return false;
        }
    }


    /**
     * Mutes or unmutes everything and saves the choice.
     * @param {boolean} muted true = no sound
     */
    setMuted(muted) {
        this.muted = muted;
        try {
            localStorage.setItem(GAME.storageKeyMuted, muted ? "1" : "0");
        } catch {
            this.muted = muted;
        }
        this.apply();
    }


    /** Applies the mute state to all sounds: muted sounds are paused, the music resumes after unmuting. */
    apply() {
        Object.values(this.sounds).forEach(audio => {
            audio.muted = this.muted;
            if (this.muted) audio.pause();
        });
        if (!this.muted && this.musicWanted) this.playLoop("music");
    }


    /**
     * Plays a short sound from the start.
     * @param {string} name name in SOUND_FILES
     */
    play(name) {
        if (this.muted) return;
        const audio = this.sounds[name];
        audio.currentTime = 0;
        audio.play().catch(() => { audio.pause(); });
    }


    /**
     * Starts a loop if it does not play yet.
     * @param {string} name name of a looping sound
     */
    playLoop(name) {
        const audio = this.sounds[name];
        if (!this.muted && audio.paused) audio.play().catch(() => { audio.pause(); });
    }


    /**
     * Switches a loop on or off.
     * @param {string} name name of a looping sound
     * @param {boolean} on true = play, false = stop
     */
    toggle(name, on) {
        if (on) return this.playLoop(name);
        if (!this.sounds[name].paused) this.sounds[name].pause();
    }


    /** Starts the background music (and remembers it, so it comes back after unmuting). */
    startMusic() {
        this.musicWanted = true;
        this.playLoop("music");
    }


    /** Stops all sounds (end of the game, back to the start page). */
    stopAll() {
        this.musicWanted = false;
        Object.values(this.sounds).forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });
    }


    /** @returns {{muted: boolean, playing: string[]}} for the tests: mute state and names of playing sounds */
    getState() {
        const playing = Object.keys(this.sounds).filter(name => !this.sounds[name].paused);
        return { muted: this.muted, playing };
    }
}
