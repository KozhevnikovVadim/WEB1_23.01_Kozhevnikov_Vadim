//В этой лабораторной тоже самое огромный код и ничего не понятно, по этому все коментарии пишу сам для себя
//Для того что бы сначала разобраться в том что имею и как это работает
//а потом уже начинать думать что и зачем нужно допилить.


//главный файл сюда я все импортирую
import { TicTacToe } from "./components/TicTacToe.js";

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}
//выше ожидание загрузки как и в 9ой лабораторной

//точка запуска всей игры
function init() {
    //создаю элемент показывающий чей ход
    const moveEl = document.getElementById('move-value')
    //в HTML <span id="move-value"></span>
    //в котором я буду писать "X" или "O"

    const onMove = (isXTurn) => { //создаю переменную при совершении хода
        //cюда будет приходить true или false
        //isXTurn = "является ли ход ходом X"
        let currentMove //создаю переменную Текущий ход которую можно будет изменить


        if (isXTurn) {
            currentMove = 'X'
        } else {
            currentMove = 'O'
        }

        moveEl.innerText = currentMove //Меняет текст на странице
    }

    //Создаю переменную которая будет хранить объект игры
    const game = TicTacToe.init(
        {
            el: document.getElementById('tic-tac-toe'), //HTML игрового поля сетка 3×3
            onMove, //передаю функцию-колбэк которую написал выше
        }
    )

    game.startGame()//вызов метода начать игру
    //вешает обработчики кликов на все 9 клеток
    //вызывает колбэк onMove(true)

    const restartBtn = document.getElementById('restart-btn') //ищу кнопку рестарта

    restartBtn.addEventListener('click', () => {
        game.restartGame()
    })
    //жду клик по кнопке
    //вызываю метод перезапуска игры
    //игра сбрасывается
}