let fileName= "aadharcard.pdf"
let extension1=fileName.slice(-2) // output is df
console.log(extension1);
let extension2=fileName.slice(-3) // output is pdf
console.log(extension2);
let extension3=fileName.slice(-4) // output is .pdf
console.log(extension3);
let extension4=fileName.slice(-5) //output is d.pdf
console.log(extension4);
let extension5=fileName.slice(0,2); //output is aa
console.log(extension5);
let extension6=fileName.slice(0,5); //output is aadha
console.log(extension6);
let extension7=fileName.slice(5,0); // output is empty string as start index is greater than end index and here swap do not support//
console.log(extension7); //output is empty string because the start index is greater than the end ind
let extension8=fileName.slice(12); // output is df because in slice if we are not mention the end index then it will consider the length of string and print same
console.log("Extension 8 is: "+extension8);
let extension9=fileName.slice(-4,-8);
console.log("Extension 9 is: "+extension9);
let extension10=fileName.slice(14)
console.log("Extension 10 is: "+extension10); // output is empty string because the start index is greater than the length of string
let extension11=fileName.slice(5,12);
console.log("Extension 11 is: "+extension11); // output is card.pdf because the start index is less than the end index and it will print the string from start index to end index

