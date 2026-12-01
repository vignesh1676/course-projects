// --------------fetch get() method------------------

// fetch("http://localhost:3000/student")
// .then(response => response.json())
// .then(data => {
//     console.log(data)
// }
// )

// ---------------post()-----------------------

// fetch("http://localhost:3000/student",{
//     method:"Post",

//     headers:{
//         "Content-Type":"application/json"
//     },
//     body: JSON.stringify({
//         "id": 3,
//         "name":"Nirmal",
//         "course":"Javascript"
//     })
// })
// .then(response => response.json)
// .then(data => {
//     console.log(data)
// })

fetch("http://localhost:3000/student", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        "id": 3,
        "name": "Nirmal",
        "course": "Javascript"
    })
})
.then(response => response.json())
.then(data => {
    console.log(data);
});

// --------------put()------------------

// fetch("", {
//     method: "PUT",

//     headers: {
//         "Content-Type": "application/json"
//     },

//     body: JSON.stringify({
//         "id": 3,
//         name: "Nirmal",
//         course: "Javascript"
//     })
// })
// .then(response => response.json())
// .then(data => {
//     console.log(data);
// });
