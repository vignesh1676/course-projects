const { error } = require("node:console");

let details = new Promise((resolve,reject) => {
 setTimeout(() => {
    resolve("Data Get Successfully")
 }, 2000);
})
details 
.then(data => {
    console.log(data)
}
)
.catch(error => {
    console.log(error);
})