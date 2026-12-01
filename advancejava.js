// ---------------closure-------------------------
// function counter() {
//     let count = 0;
//     return function() {
//         count++;
//         console.log(count);
//     }
// }
// let result = counter();
// result();
// result();
// result();
// result();


// ------------------setTimeout---------------------

// setTimeout(()=>{
// console.log("Vignesh")
// },3000)

// ------------------setInterval--------------------

// setInterval(()=>{
//   console.log("Vignesh")
// },2000)

//--------------Shallow copy-----------------

// let details = {
//    name : "vignesh",
//    age: 21,
//    address:{
//     state : "Tamilnadu",
//     location:" chennai"
//    }
// }
// let anotherperson = {...details}
// anotherperson.name = "Muthupandi";
// anotherperson.address.state = "vadakkans"
// anotherperson.address.location = "bihar"

// console.log(details);
// console.log(anotherperson)

// -------------------------deepy copy---------------------------

// let student1 ={
//     name : "Agnikundam",
//     age : 61,
//     address : {
//         location:"puliyampatti",
//         place : "ulundurpettai"
//     }
// }
// let student2 = structuredClone(student1);
// student2.name = "Iyer Jaga";
// student2.address.location = "kumbakkonam";
// student2.address.place = "thekkurpatti";

// console.log(student1);
// console.log(student2);

// ---------------call,apply and bind()--------------

// let person = {
//     name : "fernandes",
//     age : 21 
// }

// function adding(city,country){
//     console.log("My name is : "+ this.name);
//     console.log("My age is: "+ this.age);
//     console.log("I'm From: " + city)
//     console.log("The city in : " + country);
// }
// adding.call(person,"veppampatti","Tamilnadu");
// adding.apply(person,["Chennai","thentamilagam"]);
// let result = adding.bind(person,"bihar","madhyapradhesh");
// result();


// ---------------------------filter() function--------------------------

// let students = [
//     {name: "kavin", mark: 78},
//     {name: "vignesh",mark: 98},
//     { name: "Sujith",mark: 90},
//     {name: "giri", mafk : 77},
//     {name: "Nirmal",mark: 79}
// ]
// let above = students.filter(function(student){
//     return student.mark > 80; 
// });
// console.log(above);


// -----------------------map()------------------

// let students = [
//     {name: "kavin", mark: 78},
//     {name: "vignesh",mark: 98},
//     { name: "Sujith",mark: 90},
//     {name: "giri", mark : 77},
//     {name: "Nirmal",mark: 79}
// ]

// let filter = students.map(function(students){
//     return students.name;

// })
// console.log(filter);

// -----------------------reduce()------------------------------

let products = [
    { name: "Mobile", price: 10000 },
    { name: "Laptop", price: 50000 },
    { name: "Headphone", price: 2000 },
    { name: "Keyboard", price: 1000 }
];

let total = products.reduce(function(sum,product){
      return sum + product.price;
},0)
console.log(total)