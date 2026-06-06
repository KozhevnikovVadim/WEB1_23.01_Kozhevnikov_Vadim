<?php
// Лабораторная 18
echo '<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Лабораторная 18</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px;}
        .task h2 {background: #dbdbdb;}
    </style>
</head>
<body>  

<h1>Лабораторная 18</h1>';



//Задание 1
echo '<div class="task">
    <h2>Задание 1 - do...while</h2>';

$i = 0;
do {
    if ($i == 0) {
        echo "$i -- это ноль.<br>";
    } elseif ($i % 2 == 0) {
        echo "$i -- чётное число.<br>";
    } else {
        echo "$i -- нечётное число.<br>";
    }
    $i++;
} while ($i <= 10);

echo '</div>';



//Задание 2
echo '<div class="task">
    <h2>Задание 2 - Области и города</h2>';

$regions = [
    'Московская область' => ['Москва', 'Зеленоград', 'Клин'],
    'Ленинградская область' => ['Санкт-Петербург', 'Всеволожск', 'Павловск', 'Кронштадт'],
    'Рязанская область' => ['Рязань', 'Касимов', 'Кораблино', 'Скопин'],
    'Тюменская область' => ['Тюмень', 'Тобольск', 'Ишим', 'Ялуторовск'],
    'Свердловская область' => ['Екатеринбург', 'Нижний Тагил', 'Каменск-Уральский', 'Первоуральск']
];

foreach ($regions as $region => $cities) {
    echo "<strong>$region:</strong><br>";
    echo implode(', ', $cities) . ".<br><br>";
}

echo '</div>';



//Задание 3
echo '<div class="task">
    <h2>Задание 3 - транслитерация</h2>';

function translit($string) {
    $rus = [
        'а' => 'a', 'б' => 'b', 'в' => 'v', 'г' => 'g', 'д' => 'd',
        'е' => 'e', 'ё' => 'yo', 'ж' => 'zh', 'з' => 'z', 'и' => 'i',
        'й' => 'y', 'к' => 'k', 'л' => 'l', 'м' => 'm', 'н' => 'n',
        'о' => 'o', 'п' => 'p', 'р' => 'r', 'с' => 's', 'т' => 't',
        'у' => 'u', 'ф' => 'f', 'х' => 'h', 'ц' => 'ts', 'ч' => 'ch',
        'ш' => 'sh', 'щ' => 'sch', 'ъ' => '', 'ы' => 'y', 'ь' => '',
        'э' => 'e', 'ю' => 'yu', 'я' => 'ya'
    ];
    $string = mb_strtolower($string);
    $result = '';
    
    for ($i = 0; $i < mb_strlen($string); $i++) {
        $char = mb_substr($string, $i, 1);
        if (isset($rus[$char])) {
            $result .= $rus[$char];
        } else {
            $result .= $char;
        }
    }
    return $result;
}

$testString = 'Привет мир!';
echo "Строка: <strong>$testString</strong><br>";
echo "Транслитерация: <strong>" . translit($testString) . "</strong>";

echo '</div>';



//Задание 4
echo '<div class="task">
    <h2>Задание 4 - Генерируемое меню</h2>';
$menu = [
    'Компания' => [
        'Главная страница' => '#',
        'О компании' => '#',
        'Доставка и оплата' => '#',
        'Услуги' => '#',
        'Документация' => '#',
        'Контакты' => '#',
        'Металлика' => '#',
        'Каталог2' => '#'
    ],
    'Каталог' => [
        'Зимняя спецодежда' => '#',
        'Летняя спецодежда' => '#',
        'Обувь' => '#',
        'Одежда со спецзащитой' => '#',
        'Средства индивидуальной защиты' => '#',
        'Школьная форма' => '#',
        'Трикотаж' => '#',
        'Тест пустой' => '#',
        'Товары с ТП' => '#'
    ],
    'Документы' => [
        'Договор публичной оферты' => '#',
        'Сертификаты' => '#',
        'Полезная информация' => '#',
        'Текст и картинка' => '#'
    ]
];

function renderMenu($menu) {
    echo '<ul>';
    foreach ($menu as $title => $items) {
        if (is_array($items)) {
            echo "<li>$title";
            renderMenu($items);
            echo '</li>';
        } else {
            echo "<li><a href=\"$items\">$title</a></li>";
        }
    }
    echo '</ul>';
}

echo '<h3>Меню:</h3>';
renderMenu($menu);
echo '</div>';



//Задание 6
echo '<div class="task">
    <h2>Задание 6 - начинающиеся с буквы К</h2>';

$citiesWithK = [];
foreach ($regions as $region => $cities) {
    foreach ($cities as $city) {
        if (mb_substr($city, 0, 1) === 'К') {
            $citiesWithK[] = "$region: $city";
        }
    }
}

if (!empty($citiesWithK)) {
    echo "Города, начинающиеся с буквы К: <br>";
    echo "<ul>";
    foreach ($citiesWithK as $item) {
        echo "<li>$item</li>";
    }
    echo "</ul>";
} else {
    echo "Городов на букву К нету";
}

echo '</div>';

echo '</body></html>';
?>