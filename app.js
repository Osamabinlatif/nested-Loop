
// Q1: Print a 3×3 square of stars
let output = '';
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    output += "* ";
  }
  output += '<br>';
}
document.writeln('Q1. Print a 3×3 square of stars<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q2: Print a 4×4 square of numbers (1–4)
output = '';
for (let i = 1; i <= 4; i++){
  for(let j = 1; j <= 4; j++){
    output += j + ' ';
  }
  output += '<br>';
}
document.writeln('Q2. Print a 4×4 square of numbers (1–4)<br><br>'  +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q3: Print a right-angled triangle of stars
output = '';
for(let i = 1; i <= 4; i++){
  for(let j = 1; j <= i; j++){
    output += '* ';
  }
  output += '<br>';
}
document.writeln('Q3. Print a right-angled triangle of stars<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q4: Print a square of numbers from 1 to n (for n=5)
output = '';
for(let i = 1; i <= 5; i++){
  for(let j = 1; j <= 5; j++){
    output += j + ' ';
  }
  output += '<br>';
}
document.writeln('Q4. Print a square of numbers from 1 to n (for n=5)<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q5: Print a multiplication table from 1×1 up to 10×10
output = '';
for(let i = 1; i <= 10; i++){
  for(let j = 1; j <= 10; j++){
    output += (i * j) + ' ';
  }
  output += '<br>';
}
document.writeln('Q5. Print a multiplication table from 1×1 up to 10×10<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q6: Print a number triangle
output = '';
for (let i = 1; i <= 4; i++){
  for(let j = 1; j <= i; j++){
    output += j + ' ';
  }
  output += '<br>';
}
document.writeln('Q6. Print a number triangle<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q7: Print a reverse triangle of stars
output = '';
for (let i = 1; i <= 4; i++){
  for(let j = i; j <= 4; j++){
    output += '* ';
  }
  output += '<br>';
}
document.writeln('Q7. Print a reverse triangle of stars<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q8: Print a checkerboard pattern with # and .
output = '';
for (let i = 1; i <= 4; i++) {
  for (let j = 1; j <= 8; j++) {
    if ((i + j) % 2 === 0) {
      output += '#';
    } else {
      output += '.';
    }
  }
  output += '<br>';
}
document.writeln('Q8. Print a checkerboard pattern with # and .<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q9: Print all elements row by row
let arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

output = '';
for (let i = 0; i < arr.length; i++){
  for(let j = 0; j < arr[i].length; j++){
    output += arr[i][j] + ' ';
  }
  output += '<br>';
}
document.writeln('Q9. Print all elements row by row<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q10: Print all elements column by column
let arr1 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

output = '';
for (let i = 0; i < arr1[0].length; i++){
  for(let j = 0; j < arr1.length; j++){
    output += arr1[j][i] + ' ';
  }
  output += '<br>';
}
document.writeln('Q10. Print all elements column by column<br><br>' +  ' Answer: ' + '<br><br>' + output + '<hr>');


// Q11: Find the sum of all numbers
let arr2 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let sum = 0;
for (let i = 0; i < arr2.length; i++){
  for(let j = 0; j < arr2[i].length; j++){
    sum += arr2[i][j];
  }
}
document.writeln('Q11. Find the sum of all numbers<br><br>Answer: ' + sum + '<hr>');


// Q13: Find the average of all numbers
let arr3 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let totalAverage = 0;
let totalElement = 0;
for(let i = 0; i < arr3.length; i++){
  for (let j = 0; j < arr3[i].length; j++){
    totalAverage += arr3[i][j];
    totalElement++;
  }
}
document.writeln('Q13. Add all numbers and divide by the total count of elements<br><br>Answer: ' + (totalAverage / totalElement) + '<hr>');

// Q14: Find the largest number

let arr4 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let maxNum = arr4[0][0];

for(let i = 0; i <arr4.length; i++ ){
for (let j = 0; j < arr4[i].length; j++){

  if(arr4[i][j] > maxNum){
    maxNum = arr4[i][j] 
  }
}
};
document.writeln('Q14. Find the largest number<br><br>Answer: ' + maxNum + '<hr>');

// Q15: Find the smallest number

let arr5 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let minNum = arr5[0][0];

for(let i = 0; i <arr5.length; i++ ){
for (let j = 0; j < arr5[i].length; j++){

  if(arr5[i][j] < minNum){
    minNum = arr5[i][j] 
  }
}
};

document.writeln('Q15. Find the largest number<br><br>Answer: ' + minNum + '<hr>');


// Q16: Count even numbers

let arr6 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let evenNum = 0; 

for(let i = 0; i <arr6.length; i++ ){
for (let j = 0; j < arr6[i].length; j++){

  if(arr6[i][j] % 2 === 0){
    evenNum++; 
  }
}
};

document.writeln('Q16. Count even numbers<br><br>Answer: ' + evenNum + '<hr>');

// Q17: Count odd numbers

let arr7 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let oddNum = 0; 

for(let i = 0; i <arr7.length; i++ ){
for (let j = 0; j < arr7[i].length; j++){

  if(arr7[i][j] % 2 !== 0){
    oddNum++; 
  }
}
};

document.writeln('Q17. Count odd numbers<br><br>Answer: ' + oddNum + '<hr>');

// Q18: Replace negatives with 0

let arr8 = [
  [1, -2, 3],
  [-4, 5, -6],
  [7, 8, 9]
];

for(let i = 0; i < arr8.length; i++){
  for(let j = 0; j < arr8[i].length; j++){
    if (arr8[i][j] < 0){
      arr8[i][j] = 0;  
    }
  }
}

let outPut = '';
for(let i = 0; i < arr8.length; i++){
  for(let j = 0; j < arr8[i].length; j++){
    outPut += arr8[i][j] + ' ';
  }
  outPut += '<br>';
}

document.writeln('Q18. Replace negatives with 0<br><br>' + outPut + '<hr>');

// Q19:  Count numbers divisible by 5

let arr9 = [
    [5, 10, 3],
    [15, 7, 20],
    [25, 8, 30]
  
];

let countDivisible = 0;

for(let i = 0; i < arr9.length; i++){
  for(let j = 0; j < arr9[i].length; j++){
    if(arr9[i][j] % 5 === 0){
      countDivisible++
    }
  }
}

document.writeln('Q19. Count numbers divisible by 5<br><br>' + countDivisible + '<hr>');




