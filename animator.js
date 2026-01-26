class Animator {
  constructor(
    spriteSheet,
    xStart,
    yStart,
    frameWidth,
    frameHeight,
    frameCount,
    frameDuration,
    scale = 1,
    loop = true,
    framePadding = 0
  ) {
    this.spriteSheet = spriteSheet;
    this.xStart = xStart;
    this.yStart = yStart;
    this.frameWidth = frameWidth;
    this.frameHeight = frameHeight;
    this.frameCount = frameCount;
    this.frameDuration = frameDuration;
    this.scale = scale;
    this.loop = loop;
    this.framePadding = framePadding;

    this.elapsedTime = 0;
    this.totalTime = frameCount * frameDuration;
  }

  drawFrame(tick, ctx, x, y) {
    this.elapsedTime += tick;

    if (this.loop && this.elapsedTime > this.totalTime) {
      this.elapsedTime -= this.totalTime;
    }

    const frame = Math.floor(this.elapsedTime / this.frameDuration);
    const sx = this.xStart + frame * (this.frameWidth + this.framePadding);
    const sy = this.yStart;

    ctx.drawImage(
      this.spriteSheet,
      sx,
      sy,
      this.frameWidth,
      this.frameHeight,
      x,
      y,
      this.frameWidth * this.scale,
      this.frameHeight * this.scale
    );
  }
}
