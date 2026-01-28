const formatUser = (name, role) => `User: ${name} | Permission: ${role}`;

console.log("Question 1:");
console.log(formatUser("Alice", "Admin"));
console.log(" ");

const colors = ["Red", "Green", "Blue", "Yellow"];
const [firstColor, secondColor] = colors;

console.log("Question 2:");
console.log(firstColor, secondColor); 
console.log(" ");

const primary = [1, 2, 3];
const secondary = [4, 5, 6];
const combined = [...primary, ...secondary];

console.log("Question 3:");
console.log(combined);
console.log(" ");

const scores = [10, 22, 29, 33, 40];
const firstHighValue = scores.find(num => num > 25);

console.log("Question 4:");
console.log(firstHighValue); 
console.log(" ");

const inventory = [5, 10, -2, 8];
const hasNegative = inventory.some(num => num < 0);

console.log("Question 5:");
console.log("Has negative numbers:", hasNegative);
console.log(" ");

const book = { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 };
const { title, author } = book;

console.log("Question 6:");
console.log(`${title} was written by ${author}`);
console.log(" ");

const status = "Active";
const id = 101;
const session = { status, id }; 

console.log("Question 7:");
console.log(session);
console.log(" ");

const prices = [45, 10, 100, 25];
const sortedPrices = [...prices].sort((a, b) => b - a);

console.log("Question 8:");
console.log(sortedPrices);
console.log(" ");

const car = { make: "Tesla", model: "Model 3" };
const entries = Object.entries(car);

console.log("Question 9:");
console.log(entries); 
console.log(" ");

function welcome(user = "Guest") {
    return `Welcome back, ${user}!`;
}

console.log("Question 10:");
console.log(welcome("Bob"));
console.log(welcome()); 
console.log(" ");