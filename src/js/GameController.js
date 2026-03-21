/**
 * Класс содержит методы: инициализации, интервал, слушателей кликов на элементах окон игры,
 * проверки игровых условий (победа/проигрыш)
 * @param {instance} gameplay - Контейнер DOM содержащий разметку игрового поля
 */
export default class GameController {
  constructor(gameplay, interval) {
    this.gameplay = gameplay;
    this.timerId = null;
    this.newGame = null;
    this.interval = interval;
  }

  /**
   * Метод вызывает отрисовку игрового поля, и запускает слушателей click-ов
   * на элеметах разметки и с интервалом в 1с меняет позицию отрисовки goblin
   */
  init() {
    this.gameplay.drawBoard();
    this.addOnCellClickListener();
    this.goblinInterval(this.interval);
  }

  /**
   * Метод с интервалом в 1с меняет позицию отрисовки (удаляет/добавляет) goblin
   */
  goblinInterval(interval) {
    clearInterval(this.timerId);
    this.timerId = setInterval(() => {
      if (this.gameplay.goblinPosition !== null) {
        this.gameplay.deleteGoblinPosition();
      }
      this.gameplay.addGoblinPosition();
    }, interval);
  }

  /**
   * Метод добавляет слушатель кликов по ячейкам игрового поля
   */
  addOnCellClickListener() {
    this.onCellListener = event => this.onCellClick(event);
    this.gameplay.container.addEventListener('click', this.onCellListener);
  }

  /**
   * Метод-слушатель кликов по кнопке "Новая игра"
   */
  addOnNewGameClickListener() {
    this.gameplay.checkBinding();
    this.newGame = document.querySelector('.popup__button_content');
    this.onNewGameListener = () => this.onNewGameClick();
    this.newGame.addEventListener('click', this.onNewGameListener);
  }

  /**
   * Метод скрывает модальное окно "Игра окончена", убирает слушатель
   * кликов по кнопке "Новая игра" и запускает метод первичной инициализации
   */
  onNewGameClick() {
    this.gameplay.modal.hideGameOver();
    this.newGame.removeEventListener('click', this.onNewGameListener);
    this.init();
  }

  /**
   * Метод-слушатель кликов по ячейкам игрового поля
   */
  onCellClick(event) {
    const timeout = this.interval / 3;
    this.gameplay.cells.forEach(e => {
      e.classList.remove('custom_goblin');
    });
    if (event.target.classList.contains('goblin')) {
      event.target.classList.add('custom_goblin');
      setTimeout(() => {
        event.target.classList.remove('custom_goblin');
      }, timeout);
      this.gameplay.countWins.textContent = +this.gameplay.countWins.textContent + 1;
      event.target.classList.remove('goblin');
    } else {
      this.gameplay.countMiss.textContent = +this.gameplay.countMiss.textContent + 1;
      event.target.classList.add('custom');
      setTimeout(() => {
        event.target.classList.remove('custom');
      }, timeout);
    }
    this.checkWin();
  }

  /**
   * Метод проверяет условия поражения, в случае 5 промахов, отрисовывает
   * модальное окно "Игра окончена", добавляет слушатель кликов по кнопке "Новая игра",
   * отменяет интервал перерисовки goblin в игровых ячейках, удаляет слушатель кликов
   * по ячейкам игрового поля
   */
  checkWin() {
    if (this.gameplay.countMiss.textContent === '5') {
      this.gameplay.modal.insertResultToModal();
      this.gameplay.modal.showGameOver();
      this.addOnNewGameClickListener();
      this.gameplay.container.removeEventListener('click', this.onCellListener);
    }
  }
}
