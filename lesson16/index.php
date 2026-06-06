<?php
// Задание 2

$page_title = "PHP страница";

$heading = "Мой сайт";

$current_year = date("Y");

// Задание 3


function getRussianTime() {
    $hours = date("G");
    $minutes = date("i");
    
    if ($hours % 10 == 1 && $hours % 100 != 11) {
        $hour_word = "час";
    } elseif (($hours % 10 >= 2 && $hours % 10 <= 4) && ($hours % 100 < 10 || $hours % 100 >= 20)) {
        $hour_word = "часа";
    } else {
        $hour_word = "часов";
    }
    
    if ($minutes % 10 == 1 && $minutes % 100 != 11) {
        $minute_word = "минута";
    } elseif (($minutes % 10 >= 2 && $minutes % 10 <= 4) && ($minutes % 100 < 10 || $minutes % 100 >= 20)) {
        $minute_word = "минуты";
    } else {
        $minute_word = "минут";
    }
    
    return "$hours $hour_word $minutes $minute_word";
}

$formatted_time = getRussianTime();
?>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title><?php echo $page_title; ?></title>
</head>
<body>

    <h1><?php echo $heading; ?></h1>

    <p>Текущий год: <?php echo $current_year; ?></p>

    <p>Текущее время: <?php echo $formatted_time; ?></p>

</body>
</html>