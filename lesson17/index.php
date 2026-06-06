<?php
// Лабораторная 17 версия с интерактивом



//для задания 3
function add($a, $b) { return $a + $b; }
function subtract($a, $b) { return $a - $b; }
function multiply($a, $b) { return $a * $b; }
function divide($a, $b) { 
    if ($b == 0) return "Деление на ноль -_-";
    return $a / $b; 
}

//для задания 4
function mathOperation($arg1, $arg2, $operation) {
    switch ($operation) {
        case 'сложение': return add($arg1, $arg2);
        case 'вычитание': return subtract($arg1, $arg2);
        case 'умножение': return multiply($arg1, $arg2);
        case 'деление': return divide($arg1, $arg2);
        default: return "Неизвестная операция";
    }
}

//для задания 6
function power($val, $pow) {
    if ($pow == 0) return 1;
    if ($pow < 0) return 1 / power($val, -$pow);
    return $val * power($val, $pow - 1);
}

$result1 = $result2 = $result4 = $result6 = null;

if (isset($_POST['submit1'])) {
    $a = (int)$_POST['a'];
    $b = (int)$_POST['b'];
    if ($a >= 0 && $b >= 0) {
        $result1 = "Разность: $a - $b = " . ($a - $b);
    } elseif ($a < 0 && $b < 0) {
        $result1 = "Произведение: $a * $b = " . ($a * $b);
    } else {
        $result1 = "Сумма: $a + $b = " . ($a + $b);
    }
}

if (isset($_POST['submit2'])) {
    $a2 = (int)$_POST['a2'];
    if ($a2 >= 0 && $a2 <= 15) {
        $output = "";
        switch ($a2) {
            case 0: $output .= "0 ";
            case 1: $output .= "1 ";
            case 2: $output .= "2 ";
            case 3: $output .= "3 ";
            case 4: $output .= "4 ";
            case 5: $output .= "5 ";
            case 6: $output .= "6 ";
            case 7: $output .= "7 ";
            case 8: $output .= "8 ";
            case 9: $output .= "9 ";
            case 10: $output .= "10 ";
            case 11: $output .= "11 ";
            case 12: $output .= "12 ";
            case 13: $output .= "13 ";
            case 14: $output .= "14 ";
            case 15: $output .= "15 ";
                break;
        }
        $result2 = "Числа от $a2 до 15: " . $output;
    } else {
        $result2 = "Ошибка: число должно быть от 0 до 15";
    }
}

if (isset($_POST['submit4'])) {
    $num1 = (float)$_POST['num1'];
    $num2 = (float)$_POST['num2'];
    $op = $_POST['operation'];
    $result4 = mathOperation($num1, $num2, $op);
}

if (isset($_POST['submit6'])) {
    $base = (float)$_POST['base'];
    $exp = (int)$_POST['exp'];
    $result6 = power($base, $exp);
}

echo '<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Лабораторная 17 (интерактивная)</title>
</head>
<body>

<h1>Лабораторная 17 (интерактивная)</h1>

<hr>';

//Задание 1
echo '<h2>Задание 1</h2>
<form method="post">
    Число a: <input type="number" name="a" required>
    Число b: <input type="number" name="b" required>
    <button type="submit" name="submit1">Вычислить</button>
</form>';
if ($result1) echo "<p><strong>Результат:</strong> $result1</p>";



//Задание 2
echo '<hr>
<h2>Задание 2</h2>
<form method="post">
    Число a (от 0 до 15): <input type="number" name="a2" min="0" max="15" required>
    <button type="submit" name="submit2">Показать</button>
</form>';
if ($result2) echo "<p><strong>Результат:</strong> $result2</p>";



//Задание 3
echo '<hr>
<h2>Задание 3</h2>
<p>Функция с числами 100 и 5:</p>
<p>';
echo "Сложение: " . add(100, 5) . "<br>";
echo "Вычитание: " . subtract(100, 5) . "<br>";
echo "Умножение: " . multiply(100, 5) . "<br>";
echo "Деление: " . divide(100, 5);
echo '</p>';



//Задание 4
echo '<hr>
<h2>Задание 4</h2>
<form method="post">
    Число 1: <input type="number" name="num1" step="any" required>
    Число 2: <input type="number" name="num2" step="any" required>
    Операция:
    <select name="operation">
        <option value="сложение">сложение</option>
        <option value="вычитание">вычитание</option>
        <option value="умножение">умножение</option>
        <option value="деление">деление</option>
    </select>
    <button type="submit" name="submit4">Вычислить</button>
</form>';
if ($result4 !== null) echo "<p><strong>Результат:</strong> $result4</p>";



//Задание 5
echo '<hr>
<h2>Задание 5</h2>
<p>';
echo "способ 1 (через date): " . date("Y") . "<br>";
echo "способ 2 (через idate): " . idate("Y") . "<br>";
echo "способ 3 (через strftime): " . strftime("%Y") . "<br>";
echo '</p>';



//Задание 6
echo '<hr>
<h2>Задание 6</h2>
<form method="post">
    Основание: <input type="number" name="base" step="any" required>
    Степень: <input type="number" name="exp" required>
    <button type="submit" name="submit6">Вычислить</button>
</form>';
if ($result6 !== null) echo "<p><strong>Результат:</strong> $result6</p>";

echo '<hr>
</body>
</html>';
?>