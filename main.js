const gameEngine = new GameEngine();
const ASSET_MANAGER = new AssetManager();

ASSET_MANAGER.queueDownload("./sprites/sonic.png");

ASSET_MANAGER.downloadAll(() => {
  const canvas = document.getElementById("gameWorld");
  const ctx = canvas.getContext("2d");

  gameEngine.addEntity(
    new Sonic(gameEngine, ASSET_MANAGER.getAsset("./sprites/sonic.png"))
  );

  gameEngine.init(ctx);
  gameEngine.start();
});
