// -----------------reversed string---------------------------

// let string = "Vignesh";
// let reverseword = "";
// for(i = string.length-1;i >= 0;i--){
//     reverseword = reverseword + string[i];
// }
// console.log(reverseword);

// --------------palindrome in string---------------------

// let string = "madam";
// let reverse = "";
// for(i = string.length-1; i >=0 ; i--){
//     reverse = reverse + string[i]
// }
// if(string === reverse){
//     console.log("Palindrome")
    
// }
// else{
//     console.log("Not a Palindrome");
// }

// __________________Numbers of vowels in string________________________


// let givenword = "andaman"
// let count = 0;
// for(i=0;i<givenword.length;i++){
//     if(givenword[i] == "a"|| givenword[i] == "e" || givenword[i] == "i" || givenword[i] == "o" || givenword[i] == "u")
//     {
//         count++;
//     }
// }
// console.log("Vowels Count = " + count);

// ------------------number words in string ----------------------------

// let name = "Gopala Krishnan"
// let result = name.split(" ")
// console.log("Words Count = " + result.length)

// ----------------frequency in character-----------------

// let peru = "andaman and nicobar";
// let frequency = {};
// for(i = 0;i < peru.length;i++){
//     let char = peru[i];

// if(frequency[char]){
//     frequency[char]++
// }
// else {
//     frequency[char] = 1;
// }
// }
// console.log(frequency)

// -----------------remove the space in the given string--------------------------


// let words = " Naan Mahan Illa";
// let newword = "";
// for(i=0;i<words.length;i++){
//     if(words[i]!==" "){
//         newword = newword + words[i];
//     }
// }
// console.log(newword)


// ------------------find a largest number using function-------------------------

// function find(a,b,c,d){
// if(a>b && a>c && a>d){
//     return a;
// }
// else if(b>a && b > c && b>d){
//     return b;
// }
// else if(c > a && c>b && c >d){
//     return c;
// }
// else{
//     return d;
// }
// }
// console.log(find(111,30,20,40))

// --------------------function to calculate the sum of an array------------------------------------------

// function arraySum(array) {
//     let sum = 0;
//     for (let i=0;i<array.length;i++) {
//         sum=sum+array[i];
//     }
//     return sum;
// }
// console.log(arraySum([10, 20, 30, 40]));


// ------------------check whether a given string contains a particular character-----------------------

// function checkCharacter(str, char) {

//     for (let i=0;i<str.length;i++) {
//         if (str[i] === char) {
//             return "Character found";
//         }
//     }
//     return "Character not found";
// }
// console.log(checkCharacter("javascript", "a"));


// -----------------returns only the even numbers--------------------------

// function getEven(array){

//     let even=[];

//     for (let i=0;i<array.length;i++) {
//         if (array[i]%2===0) {
//             even.push(array[i]);
//         }
//     }
//     return even;
// }
// console.log(getEven([10, 15, 20, 25, 30, 35])); 