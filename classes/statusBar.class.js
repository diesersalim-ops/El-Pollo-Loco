/** A status bar in the top corner. The image with the empty bar is drawn first, the full bar is drawn over it and cut at the value. */
class StatusBar extends DrawableObject {
    percent = 100;
    label = "";


    /**
     * @param {string[]} frames six images (0, 20 ... 100 %): only the empty (first) and the full (last) image are used
     * @param {number} x position on the screen
     * @param {number} y position on the screen
     * @param {number} fillFrom where the bar starts in the image (0 to 1, measured from the images)
     */
    constructor(frames, x, y, fillFrom) {
        super();
        this.frames = frames;
        this.fillFrom = fillFrom;
        Object.assign(this, { x, y, width: 238, height: 63 });
        this.loadImages(frames);
        this.img = this.imageCache[frames[0]];
        this.fullImg = this.imageCache[frames[frames.length - 1]];
    }


    /**
     * Shows a value. The bar fills smoothly, every single step is visible.
     * @param {number} percent 0 to 100
     * @param {string} [label] text next to the bar (for example the number of coins)
     */
    setPercent(percent, label = "") {
        this.percent = Math.max(0, Math.min(100, percent));
        this.label = label;
    }


    /**
     * Draws the empty bar, the filled part and the text.
     * @param {CanvasRenderingContext2D} ctx drawing context
     */
    draw(ctx) {
        super.draw(ctx);
        this.drawFill(ctx);
        this.drawLabel(ctx);
    }


    /**
     * Draws the full bar image, cut at the current value.
     * @param {CanvasRenderingContext2D} ctx drawing context
     */
    drawFill(ctx) {
        if (this.percent <= 0 || !this.fullImg.complete || this.fullImg.naturalWidth === 0) return;
        const fraction = this.percent >= 100 ? 1 : this.fillFrom + (0.976 - this.fillFrom) * this.percent / 100;
        ctx.save();
        ctx.beginPath();
        ctx.rect(this.x, this.y, this.width * fraction, this.height);
        ctx.clip();
        ctx.drawImage(this.fullImg, this.x, this.y, this.width, this.height);
        ctx.restore();
    }


    /**
     * Draws the number next to the bar.
     * @param {CanvasRenderingContext2D} ctx drawing context
     */
    drawLabel(ctx) {
        if (!this.label) return;
        ctx.font = "34px Boogaloo, sans-serif";
        ctx.fillStyle = GAME.colors.white;
        ctx.strokeStyle = GAME.colors.brown;
        ctx.lineWidth = 5;
        ctx.strokeText(this.label, this.x + this.width + 8, this.y + 42);
        ctx.fillText(this.label, this.x + this.width + 8, this.y + 42);
    }
}
