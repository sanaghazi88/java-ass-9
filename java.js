
 var emptyMatrix = [[], [], []];






var matrix = [ 
  [0, 1, 2, 3]
];
console.log(matrix); 








for (var i = 1; i <= 10; i++) {
    console.log(i);
}


var num = prompt("Enter a number:");
var length = prompt("Enter length:");

// Run the loop to print each line
for (var i = 1; i <= length; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

console.log(""); 


for (var i = 0; i < fruits.length; i++) {
    console.log("index " + i + " is " + fruits[i]);
}





document.write("<b>Counting:</b> ");
for (var i = 1; i <= 15; i++) {
    document.write(i + (i < 15 ? ", " : ""));
}
document.write("<br><b>Reverse counting:</b> ");
for (var i = 10; i >= 1; i--) {
    document.write(i + (i > 1 ? ", " : ""));
}
document.write("<br><b>Even:</b> ");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + (i < 20 ? ", " : ""));
}
document.write("<br><b>Odd:</b> ");
for (var i = 1; i <= 19; i += 2) {
    document.write(i + (i < 19 ? ", " : ""));
}
document.write("<br><b>Series:</b> ");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k" + (i < 20 ? ", " : ""));
}











document.write("<br><h2><b>bakery items:</b></h2> ");

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Enter item name:");
var found = false;
for (var i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        found = true;
    }
}
if (found === true) {
    alert("Found in the list");
} else {
    alert("Not found in the list");
}





// question no 8

var A = [24, 53, 78, 91, 12];


var largest = A[0];

// Loop 
for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i]; 
    }
}

// Print the result
console.log("Array items: " + A.join(", "));
console.log("The largest number is " + largest);


// question number 9


for (var i = 1; i <= 100; i++) {

    if (i % 5 === 0) {
        console.log(i);
    }
}