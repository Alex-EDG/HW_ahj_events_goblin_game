import GameController from './GameController';
import GamePlay from './GamePlay';

const interval = 1050;
const boardSize = 4;
const gamePlay = new GamePlay(boardSize);
gamePlay.bindToDOM(document.getElementById('game-container'));

const gameCtrl = new GameController(gamePlay, interval);
gameCtrl.init();
