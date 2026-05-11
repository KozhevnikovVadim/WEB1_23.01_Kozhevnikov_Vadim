//1 задание
function pickPropArray(arr, prop) {
    const result1 = [];
    for (const obj of arr) {
        if (prop in obj) {
            const value = obj[prop];
            result1.push(value);
        }
    }
    return result1;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

const result1 = pickPropArray(students, 'name');

console.log(result1);

//2 задание

function createCounter() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();
counter1();
counter1();

const counter2 = createCounter();
counter2();
counter2();

//3 задание

function spinWords(str) {
    const words = str.split(" ");
    const result3 = [];

    for (const word of words) {
        if (word.length >= 5) {
            const reversedWord = word.split("").reverse().join("");
            result3.push(reversedWord);
        } else {
            result3.push(word);
        }
    }

    return result3.join(" ");
}

const result3_1 = spinWords("Привет от Legacy");
console.log(result3_1); // тевирП от ycageL

const result3_2 = spinWords("This is a test");
console.log(result3_2); // This is a test

// 4 задание

function twoIndexSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}

const nums = [2, 7, 11, 15];
const target = 9;
const result4 = twoIndexSum(nums, target);
console.log(result4);

// 5 задание

function longestSubstring(strs) {
    let longest = "";
    const firstWord = strs[0];

    for (let start = 0; start < firstWord.length; start++) {
        for (let end = start + 2; end <= firstWord.length; end++) {
            const subMaybe = firstWord.slice(start, end);

            let foundInAll = true;
            for (let i = 1; i < strs.length; i++) {
                if (strs[i].includes(subMaybe) === false) {
                    foundInAll = false;
                    break;
                }
            }

            if (foundInAll === true && subMaybe.length > longest.length) {
                longest = subMaybe;
            }
        }
    }

    return longest;
}

const result5_1 = longestSubstring(["цветок", "поток", "хлопок"]);
console.log(result5_1); // "ок"

const result5_2 = longestSubstring(["собака", "гоночная машина", "машина"]);
console.log(result5_2); // ""