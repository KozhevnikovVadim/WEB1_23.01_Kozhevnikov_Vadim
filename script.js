/*я абсолютно ничего не понимаю в этом коде - по этому буду разбираться построчно 
и все коментарии которые я напишу это я для себя, потому что пока я не разберусь с тем что делает этот код изначально
я не пойму что нужно будет с ним сделать
*/

//Ожидание загрузки страницы
if (document.readyState === 'loading') { //типо проеряет грузиться еще или нет
    document.addEventListener('DOMContentLoaded', init)
    /* *DOMContentLoaded (момент, когда HTML полностью загружен и можно работать с элементами)
    после того как дождался вызываю init
    */
} else { //если страница УЖЕ загрузилась
    init()
}

function init() { //создаю функцию init и вот что она будет делать:
    const data = { // создали объект 
        name: 'Каталог товаров', // у этого объекта есть имя Каталог (это получается data.name)
        hasChildren: true, // есть вложенные подразделы
        items: [ // содержит вот такие элементы
            {
                name: 'Мойки', // тоже есть имя (это получается data.items[0].name)
                hasChildren: true, // тоже есть подразделы
                items: [ // содержит в себе вот такие элементы:
                    {
                        name: 'Ulgran1', // это получается data.items[0].items[0].name
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT1',
                                hasChildren: false,
                                items: []
                            },
                            {
                                name: 'SMT2',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    },
                    {
                        name: 'Ulgran2', // это получается data.items[0].items[1].name
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT3',
                                hasChildren: false,
                                items: []
                            },
                            {
                                name: 'SMT4',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    }
                ]
            }, {
                name: 'Фильтры', // это получается data.items[1].name
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran3', // это получается data.items[1].items[0].name
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT5', // это получается data.items[1].items[0].items[0].name
                                hasChildren: false, //нет у него подразделов
                                items: []
                            },
                            {
                                name: 'SMT6',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    }
                ]
            }
        ]
    }


    const items = new ListItems(document.getElementById('list-items'), data)
    // где то там в index есть такое: <div class="list-items" id="list-items">
    // с помощью getElementById Находит этот <div> на странице и возвращает его
    // с помощью вызова конструктора в переменной items теперь типо лежит объект this, у которого есть свойства и методы
    //которые я определил ниже

    //вот от сюда я сейчас уберу коментарии
    items.render() //Генерирует HTML из данных и вставляет на страницу
    //сначала нужно создать HTML чтобы было на что вешать обработчики а потом уже вешать обработчики
    items.init() //вызови эту функцию прямо сейчас
    //this внутри метода показывает конкретно на объект items
    //this.el показывает на тот самый <div id="list-items"> 
    // Внутри этого дива ищутся все элементы с атрибутом data-parent
    // Для каждого найденного элемента ищется стрелочка data-open
    // На каждую стрелочку вешается обработчик клика
    // При клике на эту стрелочку вызывается toggleItems и раздел разворачивается


    /*console.log(items.renderTest(data));*/

    function ListItems(el, data) { //создаю функцию которая будет работать в 'list-items' и туда еще закинули данные Каталога
        //пока что el доступен только внутри функции ListItems
        this.el = el; //Сохраняю переданный HTML-контейнер в свойство el нового объекта
        this.data = data;
        //data - В нём лежит объект со всей структурой меню
        //Сохраняю структуру меню в свойство data в ЭТОТ объект, чтобы потом по этим данным построить HTML

        //this.init = function () {
        //делаю так что бы у ЭТОГО объекта this появился метод init
        // этот код внутри выполнится только тогда когда я напишу items.init();
        //const parents = this.el.querySelectorAll('[data-parent]')
        //найди все такие штуки у которых есть атрибут [data-parent] и запиши их в parents
        // элемент.querySelectorAll('селектор') оказывается он встроенный в JS, а не где то прописан заранее
        // <div class="list-item list-item_open" data-parent> вот такой атрибут я тут ищу 
        // такие атрибуты я нашел у Каталог товаров, Мойки, Мойка 1, Фильтры, Фильтр 1

        //parents.forEach(parent => {
        //для каждого из имеющихся элементов применяю вот такую функцию (всего так примени что то 5 раз)
        //const open = parent.querySelector('[data-open]')
        //внутри каждого parent только одна стрелочка
        //querySelector() - Только первый подходящий элемент
        // ищу img с атрибутом data-open 
        //у текущего parent найди картинку-стрелочку и сохрани ее в переменную опен

        //open.addEventListener('click', () => this.toggleItems(parent))
        // addEventListener - Когда на этот элемент кликнут — выполни функцию
        // 'click' — это клик мышкой или телефоне
        // Вызови метод toggleItems у нашего объекта, передав ему parent
        //Сейчас addEventListener вешается на каждую стрелочку отдельно - так делать видимо не стоит
        //функция у него типо вызови метод toggleItems и передай ему родительский элемент, чтобы переключить его видимость

        //})
        //} //закончил метод init
        //Ниже пишу свой сам:
        this.init = function () {
            this.el.addEventListener('click', (event) => {
                //event это объект который браузер автоматически передаёт в обработчик
                //принимает параметр event объект события который содержит информацию о клике
                const target = event.target;//.target элемент на который я реально кликнул

                if (target.hasAttribute('data-open')) {
                    //если элемент на которой тыкнули имеет атрибут data-open (а такой есть только у стрелочек)
                    const parent = target.closest('[data-parent]');
                    //поднимается вверх по цепочке родителей и ищет ближайший элемент подходящий под мой селектор
                    this.toggleItems(parent);
                    //вызываю метод переключения видимости и передаю найденный родительский элемент
                }
            });
        }

        this.render = function () { //что то он собрался отрисовывать
            //после этой строки this объекту добавляется новй метод
            this.el.innerHTML = ''; //берет все HTML-содержимое внутри элемента 
            //после чего присваивание пустой строки в innerHTML удалит всё содержимое
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data))//renderParent возвращает полный HTML сюда
            //insertAdjacentHTML() - Вставляет HTML-код в указанное место
            // 'beforeend' - "перед концом" внутрь элемента в самый низ
            //вызов метода renderParent прямо сейчас
            //(this.data) вызываю его и передаю все данные меню
            // Построй меню из данных и отдай мне готовый HTML
            // и вставь эту строку внутрь контейнера на странице
            // пока что метод renderParent пустой, видимо придется его писать 
        }
        // нужно что бы я сначала создал HTML из данных
        // и только потом повешал обработчик 


        //При первом вызове this.renderParent(this.data) — передаю все данные меню
        //При рекурсивном вызове this.renderParent(item) — передаю один вложенный элемент
        //Получается мне надо сделать проверку - есть ли у элемента вложенные разделы
        //Если есть дети — рекурсивно вызвать этот же метод для каждого ребёнка
        //Если детей нет — вызвать метод renderChildren
        //Метод должен вернуть HTML-строку
        //рекурсия остановиться тогда когда найдет когонибудь с вот такой штукой (hasChildren: false)
        //Получается он принимает узел данных и должен рекурсивно превратить его и все вложенные узлы в HTML-строку
        //this.renderParent = function (data) { //Отрисовать родительский элемент
        //проверка всех элементов на hasChildren
        //если hasChildren, то запускаем renderParent
        //если !hasChildren, то запускаем renderChildren
        //возвращает рендер родительского элемента

        //}
        //Ниже пишу свой сам:
        this.renderParent = function (data) { // принимаю data узел данных
            let html = `
                <div class="list-item list-item_open" data-parent>
                    <div class="list-item__inner">
                        <img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open>
                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                    <div class="list-item__items">
            `;
            //отличие от renderChildren в том что сюда я добавил list-item_open
            // сразу с list-item_open а не дожидаюсь toggle потому что родительский раздел должен быть открыт при загрузке страницы
            // див list-item__items открыт потому что сейчас я буду его наполнять
            if (data.hasChildren && data.items.length > 0) { //если у этого объекта есть дети и их не 0, то...
                for (const item of data.items) { //буду перебереать все элементы из массива data.items и сделаю...
                    if (item.hasChildren) { //есть у вложенного объекта дети?
                        html += this.renderParent(item); //если есть то это будет рекурсией
                        //вызываю этот же метод для вложенного элемента
                    } else { //если детей все же нету
                        html += this.renderChildren(item); //вызываю метод для конечного элемента
                        //renderChildren возвращает HTML сюда
                    }//создаёт HTML для текущего элемента и рекурсивно обходит всех его детей
                }
            }

            html += `
                    </div>
                </div>
            `;//закрываю хвосты за собой
            // первый див закрывает <div class="list-item__items">
            // а второй <div class="list-item list-item_open" data-parent>

            return html;// возвращает готовую HTML-строку тому кто его вызвал
        }


        //Принимает параметр data — один конечный узел (с hasChildren: false)
        //this.renderChildren = function (data) {
        //вовзращает рендер элемента без вложенности
        //}
        //<div class="list-item list-item_open" data-parent> это родитель у него есть list-item_open
        //Родитель имеет класс list-item_open, чтобы подменю было видно при загрузке страницы
        // <div class="list-item" data-parent> это конечный элемент без детей у него нечего будет открывать
        //метод отдаст HTML-строку тому, кто его вызвал
        //Ниже пишу свой сам:
        this.renderChildren = function (data) {
            return `
                <div class="list-item" data-parent>
                    <div class="list-item__inner">
                        <img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open>
                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                    <div class="list-item__items"></div>
                </div>
            `
        }
        //конечный элемент имеет атрибут data-parent если у него когда-нибудь появятся дети
        //class="list-item__inner" - иконка + иконка + название и у него display: flex — все элементы внутри выстраиваются в ряд
        // На место ${data.name} подставлю название из данных
        //class="list-item__items" -  в css display: none скрыто да и детей у него нет


        //типо переключить видимость элементов
        //Принимает параметр parent это HTML-элемент раздела который нужно открыть
        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open')
        }
        //classList - cвойство HTML-элемента список всех CSS-классов элемента
        //.toggle() - если класса нет — добавляет, если есть — убирает
        //'list-item_open' - название класса который он будет пытаться переключить
        //там в css есть .list-item__items - это значит подменю скрыто по умолчанию
        // а еще там есть .list-item_open > .list-item__items - это значит
        //Когда у родителя класс list-item_open пора показывать подменю
        // при клике на стрелочку вызовется toggleItems с параметром parent

        /*        this.renderTest = function (data) {
                    return `
                    <div class="test">${data.name}</div>
                    `
                }*/
    }

}
