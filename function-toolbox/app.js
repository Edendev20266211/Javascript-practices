
// IMPORT TEXT AND CHECK FUNCTIONS

import {
    capitalize,
    slugify,
    truncate,
    countWords,
    isEmail,
    isPhone,
    isEmpty,
    isBetween
} from "./text.js";

// IMPORT NUMBER FUNCTIONS

import {
    randomBetween,
    clamp,
    formatRwf,
    percentOf
} from "./numbers.js";


// TEST TEXT FUNCTIONS

console.log("CAPITALIZE:", capitalize("eden kwizera"));

console.log("SLUGIFY:", slugify("Eden Restaurant Project"));

console.log("TRUNCATE:", truncate("JavaScript is interesting", 10));

console.log("WORD COUNT:", countWords("I love learning JavaScript"));


// TEST NUMBER FUNCTIONS

console.log("RANDOM:", randomBetween(1, 10));

console.log("CLAMP:", clamp(150, 0, 100));

console.log("FORMAT RWF:", formatRwf(25000));

console.log("PERCENT:", percentOf(25, 100));


// TEST CHECK FUNCTIONS

console.log("EMAIL:", isEmail("eden@gmail.com"));

console.log("PHONE:", isPhone("+250788123456"));

console.log("EMPTY:", isEmpty(""));

console.log("BETWEEN:", isBetween(50, 0, 100));
