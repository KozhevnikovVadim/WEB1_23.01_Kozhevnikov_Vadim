//сделать доступным для импорта в других файлах
export const TicTacToe = {
  // Элемент с полями в дом дереве
  el: null,
  //начальное значение "ничего" пока игра не инициализирована и поля нет

  // Булевое значение закончилась ли игра
  isGameEnd: false,
  //когда ктото выиграет или не останется пустых клеток станет true

  // Булевое значение
  // true если текущий ход у X
  // false если текущий ход у O
  isXTurn: true,

  // Матрица 3 на 3 с информацией о полях
  matrix: [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ],
  //Хранит состояние всех клеток
  //Пустая клетка ни X ни O

  // массив победных комбинаций
  // состоит из массивов вида [row, col]
  // если все 3 значения равны, то игра окончена
  wonCombinations: [
    [[1, 1], [1, 2], [1, 3]],
    [[2, 1], [2, 2], [2, 3]],
    [[3, 1], [3, 2], [3, 3]],
    [[1, 1], [2, 2], [3, 3]],
    [[1, 3], [2, 2], [3, 1]],
    [[1, 1], [2, 1], [3, 1]],
    [[1, 2], [2, 2], [3, 2]],
    [[1, 3], [2, 3], [3, 3]],
  ],

  /**
   * Функция инициализации элементов и запуска игры
   * @returns {object} - текущий объект
   */
  init({ el, onMove }) { //деструктуризация
    //из переданного объекта возьми свойства el и onMove и создай переменные с такими же именами
    this.el = el
    this.onMove = onMove
    this.boxes = el.querySelectorAll('.tic-tac-toe__ceil')
    //ищет все элементы внутри поля
    //<div class="tic-tac-toe__ceil" data-row="1" data-col="1"></div>
    //и так девять раз

    return this //возвращает готовый к работе объект
  },

  /**
   * Функция инициализации слушателей события клика по ячейке
   */
  initListeners() {//Настроить слушателей событий
    this.boxes.forEach(box => {
      box.addEventListener('click', event => {
        //для каждой клетки вешаю обработчик клика
        //функция получает объект event с информацией о клике
        // проверка не закончилась ли игра и не пустой ли блок
        if (
          this.isGameEnd ||
          !this.isBlockEmpty(event.target)
        ) {
          return
          //если игра закончена ИЛИ клетка занята то выйди и ничего не делай
        }

        // запоминаю, кто сделал ход это и будет победитель в случае победы
        const currentPlayer = this.getCurrentTurnValue()

        // изменение значения элемента в матрице
        this.setBlockValue(event.target)
        // изменение значения элемента в дом дереве
        this.setBlockDom(event.target)//Отобразить ход в HTML

        // проверяю победу и сохраняю результат в переменную
        const isWin = this.checkForWin()

        // проверка на победу
        if (isWin) {
          // изменение статуса игры
          this.setGameEndStatus()
          setTimeout(() => {
            alert('Победил ' + currentPlayer) //выиграл тот, кто только что сходил
          })
          return
        }

        // проверка на наличие пустых блоков
        if (!this.checkHasEmptyBlocks()) { //Если нет пустых клеток значит ничья
          // изменение статуса игры
          this.setGameEndStatus()
          //setTimeout это выполнить через время, без задержки но после обновления экрана
          setTimeout(() => {
            alert('Конец игры')
          })
          return
        }

        // игра продолжается
        this.changeTurnValue() //меняю ход
        if (this.onMove) {
          this.onMove(this.isXTurn) //обновляю на экране
        }
      })
    })
  },
  /**
   * Проверка на наличие пустых блоков
   * @returns {boolean} - true если есть пустые блоки, false - если нет
   */
  checkHasEmptyBlocks() {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (this.matrix[row][col] === null) {
          return true //нашел пустую клетку все, дальше можно не проверять
        }
      }
    }

    return false
  },

  /**
   * Инициализация слушателя клика и вызов колбэка текущего хода
   */
  startGame() {
    this.initListeners()
    this.onMove(this.isXTurn)
  },

  /**
   * Сброс данных и очищение дом дерева
   */
  restartGame() {
    this.matrix = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ]
    //создаю новый массив 3×3 полностью из null

    this.boxes.forEach(box => {
      this.setBlockDom(box, true) //с параметром clear = true
    })

    this.isGameEnd = false
    this.isXTurn = true

    if (this.onMove) {
      this.onMove(this.isXTurn)//обновление табло
    }
  },

  /**
   * Проверка пустой ли блок
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @returns {boolean} - true если блок пустой
   */
  isBlockEmpty(target) {
    const [row, col] = this.getBlockPosition(target)

    return !this.matrix[row - 1][col - 1]
  },

  /**
   * Получение позиции блока из dataset
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @returns {array} - массив со строкой и колонкой target вида [row, col]
   */
  getBlockPosition(target) {
    const { row, col } = target.dataset

    return [row, col]
  },

  /**
   * Изменение значения элемента в матрице
   * Определяет значение [row, col] ячейки, после чего устанавливает
   * значение в матрице для соответствующего поля
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @param {boolean?} clear - если true - отчистить ячейку в матрице
   */
  setBlockValue(target, clear) {
    const [row, col] = this.getBlockPosition(target)

    if (clear) {
      this.matrix[row - 1][col - 1] = null
    } else {
      this.matrix[row - 1][col - 1] = this.getCurrentTurnValue()
    }
    //берёт координаты клетки из HTML и записывает в матрицу либо текущий символ X/0 либо null при очистке
  },

  /**
   * Изменение значения элемента в дом дереве
   * Определяет текущий ход, после чего устанавливает
   * значение в дом дереве
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @param {boolean?} clear - если true - отчистить target
   */
  setBlockDom(target, clear) {
    if (clear) {
      target.innerText = ''
    } else {
      target.innerText = this.getCurrentTurnValue()
    }
    //до <div></div> после <div>X</div>
    //показывает X или O в клетке на экране при очистке делает клетку пустой
  },

  /**
   * Получение строки с текущем ходом
   * @returns {string} Текущий ход 'X' или 'O'
   */
  getCurrentTurnValue() {
    if (this.isXTurn) {
      return 'X'
    } else {
      return 'O'
    }
  },

  /**
   * Изменение текущего хода в данных
   */
  changeTurnValue() {
    this.isXTurn = !this.isXTurn
  },

  /**
   * Проверка победных комбинаций
   * @returns {boolean} - true если кто-то победил
   */
  checkForWin() {
    for (let i = 0; i < this.wonCombinations.length; i++) {
      const [first, second, third] = this.wonCombinations[i]

      const v1 = this.matrix[first[0] - 1][first[1] - 1]
      const v2 = this.matrix[second[0] - 1][second[1] - 1]
      const v3 = this.matrix[third[0] - 1][third[1] - 1]

      if (v1 && v1 === v2 && v3 === v2) {
        return true
      }
    }
    return false
  },
  /**
   * Установить статус об окончании игры
   */
  setGameEndStatus() {
    this.isGameEnd = true
  },
}