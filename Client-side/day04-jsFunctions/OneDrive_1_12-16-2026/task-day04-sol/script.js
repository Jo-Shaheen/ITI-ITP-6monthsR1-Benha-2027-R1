// document.writeln("<h1 style='text-align:center;'>Task1.1</h1>");
// var user_input=prompt("Enter a word: ");

// if (user_input === null || user_input === "") {
//     document.writeln("<p>No word entered.</p>");
// } else {
//     var eLetters = eLettersCounter(user_input);
//     document.writeln("<p>The word '" + user_input + "' contains " + eLetters + " 'e' letters.</p>");
// }
// function eLettersCounter(word) {
//     var count = 0;
//     word = word.trim().toLowerCase();
//     for (var i = 0; i < word.length; i++) {
//         if (word[i] === 'e') {
//             count++;
//         }
//     }
//     return count;
// }



// document.writeln("<h1 style='text-align:center;'>Task1.2</h1>");

// var numsOpinput = prompt("Enter the first, second and third number (e.g., 5, 3, 8): ");

// if (numsOpinput === null || numsOpinput.trim() === "") {
//     document.writeln("<p>No numbers entered.</p>");
// } else {
//     var numsOp = numsOpinput.split(",");

//     if (numsOp.length !== 3) {
//         document.writeln("<p>Invalid input. Please enter exactly three numbers.</p>");
//     } else {
//         var num1 = parseInt(numsOp[0]);
//         var num2 = parseInt(numsOp[1]);
//         var num3 = parseInt(numsOp[2]);

//         if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
//             document.writeln("<p>Invalid input. Please enter valid numbers.</p>");
//         } else {
//             showResult("sum of 3 numbers",            num1, num2, num3, sumOfNumbers);
//             showResult("multiplication of 3 numbers", num1, num2, num3, multiplyOfNumbers);
//             showResult("division of 3 numbers",       num1, num2, num3, divideOfNumbers);
//         }
//     }
// }

// function showResult(label, a, b, c, callback) {
//     document.writeln(
//         "<p>The " + label + " of " + a + ", " + b + ", and " + c +
//         " is: " + callback(a, b, c) + "</p>"
//     );
// }

// function sumOfNumbers(a, b, c)      {
//      return a + b + c; }
// function multiplyOfNumbers(a, b, c) { 
//     return a * b * c; }
// function divideOfNumbers(a, b, c) {
//     if (b === 0 || c === 0) return "Division by zero is not allowed.";
//     return a / b / c;
// }

// document.writeln("<hr>")
// document.writeln("<h1 style='text-align:center;'>Task1.4 You Skipped 1.3 PDF mistake</h1>");
// var numsSortinput = prompt("Enter numbers you want to sort(e.g., 5, 3, 8,...etc): ");
// if (numsSortinput === null || numsSortinput.trim() === "") {
//     document.writeln("<p>No numbers entered.</p>");
// } else {
// var numsUnsorted = numsSortinput.trim().split(",");

// var numsSortedAsce = numsUnsorted.slice().sort(function(a, b) {
//     return a - b;
// });
// var numsSortedDesc = numsUnsorted.slice().sort(function(a, b) {
//     return b - a;
// });


// document.writeln("<p>Values you entered: " + numsSortinput + "</p>");
// document.writeln("<p>Sorted numbers in ascending order: " + numsSortedAsce + "</p>");
// document.writeln("<p>Sorted numbers in descending order: " + numsSortedDesc + "</p>");
// }


// document.writeln("<hr>")
// document.writeln("<h1 style='text-align:center;'>Task1.4 You Skipped 1.5 PDF mistake</h1>");

// document.writeln("<hr>");
// document.writeln("<h1 style='text-align:center;'>Task1.5</h1>");

// var textInput = prompt("Enter any word or sentence: ");
// var letterToSearchFor = prompt("Enter the letter you want to search for: ");

// if (
//     textInput === null || textInput.trim() === "" ||
//     letterToSearchFor === null || letterToSearchFor.trim() === ""
// ) {
//     document.writeln("<p>No text or letter entered.</p>");
// } else {
//     textInput = textInput.trim().toLowerCase();
//     letterToSearchFor = letterToSearchFor.trim().toLowerCase();
//     var locations = [];
//     for (var i = 0; i < textInput.length; i++) {
//             if (textInput[i] === letterToSearchFor) {
//                 locations.push(i);
//             }  
//     }

//     document.writeln("<p>String: \"" + textInput + "\"</p>");
//     document.writeln("<p>Letter: \"" + letterToSearchFor + "\"</p>");
//     document.writeln("<p>Array: [" + locations.join(", ") + "]</p>");
    
// }
// var score = 75
// processScore(score, function (score){
    
//     console.log("Passed with: "+ score);
    
// }, function(score){
//     console.log("Failed with: "+ score);
// });
// function processScore(score, onPass,onFail){
//     if(score >=50){
//         if(typeof onPass === "function"){
//             onPass(score)
//         }
//     }
//     else {
//         if(typeof onFail === "function"){
//             onFail(score)
//         }
//     }

// }
function runIfEven(num, callback){
    if (num % 2 === 0) {
        if (typeof callback === "function") {
            callback(num);
        }
    }
}
runIfEven(8,function(num){
    console.log(num);
});