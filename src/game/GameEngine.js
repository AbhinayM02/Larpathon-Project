// Thin Phaser bootstrap & bridge helper for React

import Phaser from 'phaser';
import { CampusScene } from './scenes/CampusScene';

export function createGameInstance(parentId, initialLocation = 'entrance', menuMode = true) {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: parentId,
    backgroundColor: '#111524',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    physics: {
      default: 'arcade',
      arcade: { debug: false },
    },
    scene: [CampusScene],
    render: {
      antialias: true,
      pixelArt: false,
    },
  });

  game.events.once('ready', () => {
    const scene = game.scene.getScene('CampusScene');
    if (scene) {
      scene.scene.restart({ location: initialLocation, menuMode });
    }
  });

  return game;
}
