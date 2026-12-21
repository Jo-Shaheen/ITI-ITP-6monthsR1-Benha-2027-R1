document.writeln("<h1 style='color: blue; text-align: center;'>Task 01</h1>");
function pickRandom(arr) {
  var chosenNames = [];
  for (var i = 0; i < 2; i++) {
    var randomIndex = Math.floor(Math.random() * arr.length);
    chosenNames.push(arr[randomIndex]);
  }
  return chosenNames;
}

var arrOfnames = prompt(
  "Enter names separated by commas (eg. ahmed,mona..etc):",
);
if (arrOfnames === null || arrOfnames.length === 0) {
  document.writeln("<p>No names were entered.</p>");
} else {
  arrOfnames = arrOfnames.split(",");
  document.writeln(
    "<p>Randomly selected names: " + pickRandom(arrOfnames) + "</p>",
  );
}

document.writeln("<hr>");

document.writeln("<h1 style='color: blue; text-align: center;'>Task 02</h1>");
function printFullObject(obj) {
  for (var key in obj) {
    if (typeof obj[key] === "object") {
      printFullObject(obj[key]);
    } else {
      document.writeln("<p>" + key + ": " + obj[key] + "</p>");
    }
  }
}
const student = {
  name: "John",
  age: 20,
  grades: {
    math: 90,
    science: 85,
    litreature: 88,
  },
  contactInfo: {
    email: "john@example.com",
    phone: "123-456-7890",
  },
};
printFullObject(student);

document.writeln("<hr>");
document.writeln("<h1 style='color: blue; text-align: center;'>Task 03</h1>");

var library = {
  books: [
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      year: 1925,
    },
    {
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      year: 1960,
    },
  ],
};

/* Question, How can I make it more Generic, How can I see the key that I amlooping through"*/
function printBookTitles(library) {
  var titles = [];
  for (var i = 0; i < library.books.length; i++) {
    titles.push(library.books[i].title);
  }
  for (var i = 0; i < titles.length; i++) {
    document.writeln("<p>" + titles[i] + "</p>");
  }
}

printBookTitles(library);

document.writeln("<hr>");
document.writeln("<h1 style='color: blue; text-align: center;'>Task 04</h1>");

var sum = (n1, n2) => n1 + n2;
var subtract = (n1, n2) => n1 - n2;
var multiply = (n1, n2) => n1 * n2;
var divide = (n1, n2) => n1 / n2;

var inputNumsOp = prompt("Enter two numbers and an operation (eg. 5,3,+):");
if (inputNumsOp === null || inputNumsOp.length === 0) {
  document.writeln("<p>No input was provided.</p>");
} else {
  var parts = inputNumsOp.split(",");
  if (parts.length !== 3) {
    document.writeln(
      "<p>Invalid input format. Please enter two numbers and an operation separated by commas.</p>",
    );
  } else {
    var n1 = parseFloat(parts[0]);
    var n2 = parseFloat(parts[1]);
    var operation = parts[2];
    var result = applyOperation(n1, n2, operation);
    document.writeln("<p>Result: " + result + "</p>");
  }
}

function applyOperation(n1, n2, operation) {
  switch (operation) {
    case "+":
      return sum(n1, n2);
    case "-":
      return subtract(n1, n2);
    case "*":
      return multiply(n1, n2);
    case "/":
      if (n2 === 0) {
        return "Error: Division by zero is not allowed.";
      } else {
        return divide(n1, n2);
      }

    default:
      return "Invalid operation. Please use +, -, *, or /.";
  }
}
