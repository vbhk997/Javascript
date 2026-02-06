let score = 100;     
let temperature = 36.6;        
let greeting = "Hello, JavaScript!";
let isLearningFun = true;  

console.log(score);
console.log(temperature);
console.log(greeting);
console.log(isLearningFun);

let student = {
  name: "Vaibhav",
  age: 22,
  subjects: ["Math", "CS", "Physics"]
};

student.isGraduated = false;

let primeNumbers = [2, 3, 5, 7, 11];

primeNumbers[1] = 4;
console.log(primeNumbers[1], "Mistake detected");

primeNumbers[1] = 3;
console.log(primeNumbers);

let a = 10;
let b = 3;

console.log("Sum:", a + b);
console.log("Product:", a * b);
console.log("Modulus:", a % b);

let x = 5;
let y = 8;

console.log(x > y);
console.log(x < y);
console.log(x === y);
console.log(x !== y);

console.log(true && false);
console.log(true || false);

if (score > 50) {
  console.log("Great job!");
} else {
  console.log("Keep trying!");
}

for (let i = 0; i < primeNumbers.length; i++) {
  console.log(primeNumbers[i]);
}

while (score > 0) {
  score--;
}

function eventCountdown(eventDate) {
  const now = new Date();
  const event = new Date(eventDate);
  const timeDiff = event - now;

  let seconds = Math.floor(timeDiff / 1000);
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  let days = Math.floor(hours / 24);

  hours %= 24;
  minutes %= 60;
  seconds %= 60;

  return `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds remaining until the event.`;
}

const countdownMessage = eventCountdown('December 31, 2024 23:59:59');
console.log(countdownMessage);

function swap(a, b, c) {
  let temp = a;
  a = b;
  b = c;
  c = temp;
  return [a, b, c];
}

console.log(swap(1, 2, 3));

function findLongestWord(sentence) {
  const words = sentence.split(' ');
  let longest = "";

  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}

console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));
