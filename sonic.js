class Sonic {
  constructor(game, spriteSheet) {
    this.game = game;
    this.x = 100;
    this.y = 300;
    this.speed = 200;

    // From debugger (corrected):
    const xStart = 7;
    const yStart = 80;
    const frameWidth = 30;   // 37 - 7
    const frameHeight = 38;  // 118 - 80

    const frameCount = 8;    // try 8 first
    const frameDuration = 0.08;
    const scale = 4;

    this.runAnim = new Animator(
      spriteSheet,
      xStart,
      yStart,
      frameWidth,
      frameHeight,
      frameCount,
      frameDuration,
      scale,
      true,
      0 // no padding
    );
  }

  update() {
    this.x += this.speed * this.game.clockTick;
    if (this.x > 1024) this.x = -100;
  }

  draw(ctx) {
    this.runAnim.drawFrame(this.game.clockTick, ctx, this.x, this.y);
  }
}
