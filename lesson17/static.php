<?php
// Лабораторная 17 версия без интерактива
echo '<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Лабораторная 17</title>
</head>
<body>

<h1>Лабораторная 17</h1>';



//Задание 1
echo '<h2>Задание 1</h2>';

$a = -5;
$b = -7;
echo "a = $a, b = $b<br>";

if ($a >= 0 && $b >= 0) {
    $result = $a - $b;
    echo "Результат (разность): $a - $b = $result<br>";
} elseif ($a < 0 && $b < 0) {
    $result = $a * $b;
    echo "Результат (произведение): $a * $b = $result<br>";
} else {
    $result = $a + $b;
    echo "Результат (сумма): $a + $b = $result<br>";
}



//Задание 2
echo '<h2>Задание 2</h2>';
$a2 = 7;
echo "a = $a2<br>";
echo "Числа от $a2 до 15: ";

switch ($a2) {
    case 0: echo "0 ";
    case 1: echo "1 ";
    case 2: echo "2 ";
    case 3: echo "3 ";
    case 4: echo "4 ";
    case 5: echo "5 ";
    case 6: echo "6 ";
    case 7: echo "7 ";
    case 8: echo "8 ";
    case 9: echo "9 ";
    case 10: echo "10 ";
    case 11: echo "11 ";
    case 12: echo "12 ";
    case 13: echo "13 ";
    case 14: echo "14 ";
    case 15: echo "15 ";
        break;
}
echo "<br>";



//задание 3
echo '<h2>Задание 3</h2>';

function add($x, $y) { return $x + $y; }
function subtract($x, $y) { return $x - $y; }
function multiply($x, $y) { return $x * $y; }
function divide($x, $y) { 
    if ($y == 0) return "Деление на ноль -_-";
    return $x / $y; 
}

$x = 15;
$y = 5;
echo "Функция с числами x = $x, y = $y<br>";
echo "Сложение: " . add($x, $y) . "<br>";
echo "Вычитание: " . subtract($x, $y) . "<br>";
echo "Умножение: " . multiply($x, $y) . "<br>";
echo "Деление: " . divide($x, $y) . "<br>";



//задание 4
echo '<h2>Задание 4</h2>';

function mathOperation($arg1, $arg2, $operation) {
    switch ($operation) {
        case 'сложение':
            return add($arg1, $arg2);
        case 'вычитание':
            return subtract($arg1, $arg2);
        case 'умножение':
            return multiply($arg1, $arg2);
        case 'деление':
            return divide($arg1, $arg2);
        default:
            return "Неизвестная операция";
    }
}

$num1 = 20;
$num2 = 10;
echo "Демонстрация mathOperation с числами $num1 и $num2<br>";
echo "сложение: " . mathOperation($num1, $num2, 'сложение') . "<br>";
echo "вычитание: " . mathOperation($num1, $num2, 'вычитание') . "<br>";
echo "умножение: " . mathOperation($num1, $num2, 'умножение') . "<br>";
echo "деление: " . mathOperation($num1, $num2, 'деление') . "<br>";



//задание 5
echo '<h2>Задание 5</h2>';

echo "способ 1 (через date): " . date("Y") . "<br>";
echo "способ 2 (через idate): " . idate("Y") . "<br>";
echo "способ 3 (через strftime): " . strftime("%Y") . "<br>";



//задание 6
echo '<h2>Задание 6</h2>';

function power($val, $pow) {
    if ($pow == 0) return 1;
    if ($pow < 0) return 1 / power($val, -$pow);
    return $val * power($val, $pow - 1);
}

echo "2 в степени 2 = " . power(2, 2) . "<br>";
echo "3 в степени 3 = " . power(3, 3) . "<br>";
echo "6 в степени 0 = " . power(5, 0) . "<br>";
echo "2 в степени -1 = " . power(2, -1) . "<br>";

echo '</body></html>';
?>