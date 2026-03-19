import Modal from './Modal';

/**
 * Класс генерирует HTML-разметку игрового поля по переданным данным ( boardSize ),
 * с фиксированным количеством элементов по стороне поля.
 * @param {number} boardSize - Количеством элементов игрового поля по стороне
 */
export default class GamePlay {
  constructor(boardSize = 4) {
    this.boardSize = boardSize;
    this.container = null;
    this.cells = [];
    this.goblinPosition = null;
    this.countWins = null;
    this.countMiss = null;
    this.modal = null;
  }

  /**
   * Метод получает HTMLElement из DOM и записывает его в свойство this.container
   * @param {HTMLelement} container - HTMLElement для интеграции в DOM
   */
  bindToDOM(container) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('container is not HTMLElement');
    }
    this.container = container;
    this.modal = new Modal(container);
  }

  /**
   * Метод генерирует HTML-разметку с учётом переданных в конструктор класса данным и
   * втавляет её в DOM
   */
  drawBoard() {
    this.checkBinding();
    this.modal.insertToDOM(Modal.gameOver());
    this.container.innerHTML = `<h1>Whack the goblin</h1>
                                <div class="control">
                                    <div class="control_wins">Количество попаданий: <span>0</span></div>
                                    <div class="control_miss">Количество промахов: <span>0</span></div>
                                </div>`;
    this.countWins = this.container.querySelector('.control_wins span');
    this.countMiss = this.container.querySelector('.control_miss span');
    const board = document.createElement('div');
    board.className = 'board';
    const cellSize = `calc(80vh / ${this.boardSize})`;
    board.style.gridTemplateColumns = `repeat(${this.boardSize}, ${cellSize}`;
    board.style.gridTemplateRows = `repeat( ${this.boardSize}, ${cellSize}`;
    const cell = '<div class="cell"></div>';

    for (let i = 0; i < this.boardSize ** 2; i++) {
      board.innerHTML += cell;
    }

    this.cells = [...board.children];
    this.container.appendChild(board);
    this.listener = event => this.onCellClick(event);
  }

  /**
   * Метод рандомно генерирует index ячейки игрового поля в которой будет отрисован goblin
   * @returns {number} - Индекс ячейки игрового поля в которой будет отрисован goblin
   */
  getRandomIndex() {
    const index = Math.floor(Math.random() * this.boardSize ** 2);
    if (index === this.goblinPosition) {
      return this.getRandomIndex();
    }

    return index;
  }

  /**
   * Метод отображает goblin в ячейке игрового поля путем добавления в соответствующий
   * HTMLElement из DOM, класса 'goblin'
   */
  addGoblinPosition() {
    this.goblinPosition = this.getRandomIndex();
    this.cells[this.goblinPosition].classList.add('goblin');
  }

  /**
   * Метод прекращает отображть goblin в ячейке игрового поля путем удаления из
   * соответствующего HTMLElement из DOM, класса 'goblin'
   */
  deleteGoblinPosition() {
    this.cells[this.goblinPosition].classList.remove('goblin');
  }

  /**
   * Метод проверяет связь контейнера с DOM
   */
  checkBinding() {
    if (this.container === null) {
      throw new Error('GamePlay not bind to DOM');
    }
  }
}
