import GamePlay from '../GamePlay';

const testGame = new GamePlay(4);

test('Метод drawBoard должен сформировать ошибку', () => {
  testGame.container = null;
  expect(() => testGame.drawBoard()).toThrow(new Error('GamePlay not bind to DOM'));
});

test('Метод checkBinding должен сформировать ошибку', () => {
  testGame.container = null;
  expect(() => testGame.checkBinding()).toThrow(new Error('GamePlay not bind to DOM'));
});
