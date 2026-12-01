//-------------------------find the largest number in array-------------------------------


// let array = [10,12,30,303,299,-8282,-9999,16];
// let perusu = array[0];
//  for(i = 1;i < array.length;i++){
//     if(array[i] > perusu){
//         perusu = array[i];
//     }
//  }
//  console.log("Largest Number is : " + perusu);


//------------------------find the smallest number in array---------------------------------------



// let array = [10,12,30,303,299,-8282,-9999,16];
// let perusu = array[0];
//  for(i = 1;i < array.length;i++){
//     if(array[i] < perusu){
//         perusu = array[i];
//     }
//  }
//  console.log("Largest Number is : " + perusu);

//----------------add elements in an array-----------------------------

// let array = [10,20,30,40,50];
// let sum = 0;
// for(let i=0;i < array.length;i++){
//    sum = sum + array[i];
// }
// console.log(sum);

// --------------------------Reverse an elemnt in an array-------------------------------------------------

// let number = [10000,20000,30000,2,3,4,54,232,3]
// let sum = [];
// for(i = number.length-1;  i>=0 ;i--){
//     sum.push(number[i])
// }
// console.log(sum)

// ------------------remove duplicate number-------------------
  
// let duplicate = [1,1,2,2,3,3,4,4]
// let sum = [];
// for (i=1;i < duplicate.length;i++){
//     if(!sum.includes(duplicate[i])){
//         sum.push(duplicate[i]);
//     }
// }
// console.log(sum)

// ---------------find second largest number in an array-------------------


// let array = [-10, -50, -20, -40, -30];

// let largest = -Infinity;
// let secondLargest = -Infinity;

// for (let i = 0; i < array.length; i++) {

//     if (array[i] > largest) {
//         secondLargest = largest;
//         largest = array[i];
//     }
//     else if (array[i] > secondLargest && array[i] !== largest) {
//         secondLargest = array[i];
//     }

// }

// console.log("Second Largest:", secondLargest);


//------------ count the odd and even--------------

// let given = [10,20,11,21,33,14,100];
// let even = 0;
// let odd = 0;
// for(i = 0;i< given.length; i++){
//     if(given[i]% 2 == 0){
//         even ++;
//     }
//     else{
//         odd ++;
//     }
// }
// console.log("Total Even No is : " + even)
// console.log("Total Odd No is : " +odd)

// ---------------------  seperate positive and negative number----------------------------------

// let nums = [-11,-23,210,234,100,-12];
// let positive = [];
// let negative = [];
// for (i = 0; i < nums.length;i++){
//     if(nums[i] > 0){
//         positive.push(nums[i])
//     }
//     else{
//            negative.push(nums[i])
//     }
// }
// console.log("Positive Number : " + positive);
// console.log("Negative Number : " + negative);

// Seperate the common numbers 

// let num1 = [10,20,30,12,34,55];
// let num2 = [20,12,11,34,43,65];
// let pudhusu = [];

// for(i =0; i < num1.length;i++ ){
//     for(j=0;j< num2.length;j++){
//         if(num1[i] == num2[j]){
//             pudhusu.push(num1[i])
//         }
//     }
// }
// console.log(pudhusu)
