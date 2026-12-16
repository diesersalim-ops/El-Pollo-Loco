/** Base class: everything with a position, a size and an image. */
class DrawableObject {
    x = 0;
    y = 0;
    width = 100;
    height = 100;
    img = null;
    imageCache = {};
    otherDirection = false;
    offset = { top: 0, bottom: 0, left: 0, right: 0 };


    /**
     * Loads one image as the current image.
     * @param {string} path image file
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }


    /**
     * Loads many images into the cache (key = path), so animations do not flicker.
     * @param {string[]} paths image files
     */
    loadImages(paths) {
        paths.forEach(path => {
            const img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }


    /**
     * Draws the current image. When the object looks to the other side, the image is mirrored.
     * Nothing is drawn while the image is missing, still loading or broken (a broken image would make drawImage throw).
     * @param {CanvasRenderingContext2D} ctx drawing context
     */
    draw(ctx) {
        if (!this.img || !this.img.complete || this.img.naturalWidth === 0) return;
        if (!this.otherDirection) return ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
        ctx.save();
        ctx.translate(this.x + this.width, this.y);
        ctx.scale(-1, 1);
        ctx.drawImage(this.img, 0, 0, this.width, this.height);
        ctx.restore();
    }


    /**
     * The hit box: the visible part of the image without the empty border.
     * @param {{top: number, bottom: number, left: number, right: number}} [o] empty borders (default: the object's own offset)
     * @returns {{left: number, right: number, top: number, bottom: number}} box in world coordinates
     */
    getBox(o = this.offset) {
        const flip = this.otherDirection;
        return {
            left: this.x + (flip ? o.right : o.left),
            right: this.x + this.width - (flip ? o.left : o.right),
            top: this.y + o.top,
            bottom: this.y + this.height - o.bottom,
        };
    }
}
