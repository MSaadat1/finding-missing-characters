// finding missing characters
// 1. finding missing numbers
// for this challenge
// we need, loop, empty array, new.Set() for clean, short,fast approach
// and Math.max() to find missing number

function missingNumber(num) {
  let result = [];
  let newSet = new Set(num);
  let restOfNum = Math.max(...num);
  for (let i = 1; i <= restOfNum; i++) {
    if (!newSet.has(i)) {
      result.push(i);
    }
  }
  return result;
}

console.log(missingNumber([1, 2, 4]));

// 2. finding the missing letters
// to do this
// we a variable of all alphabets to compare, new Set() with join() and toLowerCase methods

function missingLetters(str) {
  let letters = "abcdefghigklmnopqrstuvwxyz";
  let newSet = new Set(str.join("").toLowerCase());

  for (let i = 0; i < letters.length; i++) {
    if (!newSet.has(letters[i])) {
      return letters[i];
    }
  }
  return null;
}

console.log(missingLetters(["a", "c", "d"]));
