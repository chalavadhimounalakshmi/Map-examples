//1.Square and cube
//Convert every number into an object containing its square and cube.  Input: [2, 3, 4, 5]  Output: [{square:4, cube:8}, {square:9, cube:27}, {square:16, cube:64}, {square:25, cube:125}]   in javascript
// let number =[2,3,4,5];
// let result=[];
// for (let i=0;i<number.length;i++){
//     let square=number[i]*number[i];
//     let cube=number[i] * number[i]*number[i];
//     result[i]={
//         square:square,
//         cube:cube,
//     }
// };
// console.log(result)

//output:
//[
//  { square: 4, cube: 8 },
//  { square: 9, cube: 27 },
//  { square: 16, cube: 64 },
//  { square: 25, cube: 125 }
// ]

//find the square and cube of every number with using map.
// let numbers=[2,3,4,5]
// let result=numbers.map(function(num){
//     return {
//         square:num*num,
//         cube:num*num*num
//     };
// });
// console.log(result)

//output:
//[
// { square: 4, cube: 8 },
//  { square: 9, cube: 27 },
//  { square: 16, cube: 64 },
//  { square: 25, cube: 125 }
//]
//_________________________________________________________________________________________________________________________________________//
//2.convert every word into uppercase and strore its length pure logic
// let words=["javascript","react","python","python","java"];
// let result=[];
// for (let i=0;i<words.length;i++){
//     let name="";
//     let length=0;

//     for (let j=0;j<words[i].length;j++){
//         let ch=words[i].charCodeAt(j);
//         name=name+String.fromCharCode(ch-32);
//         length++;
//     }
//     result[i]={
//         name:name,
//         length:length
//     };
// }
// console.log(result);

//output:
// [
//  { name: 'JAVASCRIPT', length: 10 },
//  { name: 'REACT', length: 5 },
//  { name: 'PYTHON', length: 6 },
//  { name: 'PYTHON', length: 6 },
//  { name: 'JAVA', length: 4 }
// ]

//convert every word into uppercase and strore its length using map
// let words=["javascript","react","python","java"];
// let result=words.map(function(words){
//     return{
//         name: words.toUpperCase(),
//         length: words.length

//     };
// });
// console.log(result)

//output:
// [
//  { name: 'JAVASCRIPT', length: 10 },
//  { name: 'REACT', length: 5 },
//  { name: 'PYTHON', length: 6 },
//  { name: 'PYTHON', length: 6 },
//  { name: 'JAVA', length: 4 }
// ]

//______________________________________________________________________________________________________________________________________________//
//3.Combine firstName and lastName of every employee using pure logic.
// let employees=[
//     {firstname:"Rahul",lastname:"Sharma"},
//     {firstname:"Priya",lastname:"Reddy"},
//     {firstname:"Arjun",lastname:"Kumar"}
// ];
// let result=[];
// for(let i=0;i<employees.length;i++){
//     result[i]=employees[i].firstname+" "+employees[i].lastname;

// }
// console.log(result);

//output:
// [ 'Rahul Sharma', 'Priya Reddy', 'Arjun Kumar' ]

//Combine firstName and lastName of every employee using map.
// let employees=[
//     {firstname:"Rahul",lastname:"Sharma"},
//     {firstname:"Priya",lastname:"Reddy"},
//     {firstname:"Arjun",lastname:"Kumar"}
// ];
// let result=employees.map(function(emp){
//     return emp.firstname+" "+emp.lastname;
// });
// console.log(result)

//output:
// [ 'Rahul Sharma', 'Priya Reddy', 'Arjun Kumar' ]

//___________________________________________________________________________________________________________________________________________//

//4.update student results (pure logic)
// let student=[
//     {name:"Rahul",marks:85},
//     {name:"priya",marks:32},
//     {name:"Arjun",marks:65}
// ];
// let result=[];
// for(let i=0;i<student.length;i++){
//     if(student[i].marks>=40){
//         student[i].result="pass";
//     }else{
//         student[i].result="fail";
//     }
//     result[i]=student[i];
// }
// console.log(result);
//output:
//[
//  { name: 'Rahul', marks: 85, result: 'pass' },
//  { name: 'priya', marks: 32, result: 'fail' },
//  { name: 'Arjun', marks: 65, result: 'pass' }
//]

//update student results with map
// let student=[
//     {name:"Rahul",marks:85},
//     {name:"Priya",marks:32},
//     {name:"Arjun",marks:65}
// ];
// let result=student.map(function(student){
//     return{
//         name:student.name,
//         marks:student.marks,
//         result:student.marks>=40?"pass":"Fail"
//     };
// });
// console.log(result);

//output:
// [
//  { name: 'Rahul', marks: 85, result: 'pass' },
//  { name: 'Priya', marks: 32, result: 'Fail' },
//  { name: 'Arjun', marks: 65, result: 'pass' }
// ]

//___________________________________________________________________________________________________________________________________________//

//5.Transform product prices with pure logic
// let product=[
//     {name:"laptop",price:50000},
//     {name:"Mouse",price:800},
//     {name:"Keyboard",price:150}
// ];
// let result=[];
// for(let i=0;i<product.length;i++){
//     let gst=product[i].price*18/100;
//     product[i].finalprice=product[i].price+gst;
//     result[i]=product[i];
// }
// console.log(result);
//output:
// [
//  { name: 'laptop', price: 50000, finalprice: 59000 },
//  { name: 'Mouse', price: 800, finalprice: 944 },
//  { name: 'Keyboard', price: 150, finalprice: 177 }
// ]
//Transform product prices with map
// let product = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 800 },
//     { name: "Keyboard", price: 1500 }
// ];

// let result = product.map(function(item) {
//     return {
//         name: item.name,
//         price: item.price,
//         finalPrice: item.price + (item.price * 18 / 100)
//     };
// });

// console.log(result);

//output:
//[
//  { name: 'Laptop', price: 50000, finalPrice: 59000 },
//  { name: 'Mouse', price: 800, finalPrice: 944 },
//  { name: 'Keyboard', price: 1500, finalPrice: 1770 }
//]
//____________________________________________________________________________________________________________________________________________//

//6.Increment every character by one alphabet position (pure logic)

// let words = ["abc", "hero"];
// let result = [];

// for (let i = 0; i < words.length; i++) {

//     let newWord = "";

//     for (let j = 0; j < words[i].length; j++) {

//         let ch = words[i].charCodeAt(j);

//         newWord = newWord + String.fromCharCode(ch + 1);
//     }

//     result[i] = newWord;
// }

// console.log(result);
// console.log(words);
//output:
//[ 'bcd', 'ifsp' ]
//[ 'abc', 'hero' ]

//Increment every character by one alphabet position (uisng map)
let words = ["abc", "hero"];

let result = words.map(function(word) {

    return word.split("").map(function(ch) {

        let ascii = ch.charCodeAt(0);
        return String.fromCharCode(ascii + 1);

    }).join("");

});

console.log(result);
console.log(words);

//output:
//[ 'bcd', 'ifsp' ]
//[ 'abc', 'hero' ]












