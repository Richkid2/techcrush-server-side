// step 1: import the express module
const express = require('express');

// step 2: create an Express application instance
const app = express();

// body parsing
app.use(express.json())

const studentInfo = [
    { name: "Alice", age: 20, grade: "A"},
    { name: "Richard", age: 22, grade: "B"},
    { name: "Charlie", age: 24, grade: "C"},
]

app.get("/all-data",(req , res)=>{
    res.json(studentInfo)
})

// step 3: define a route handler for GET requests to /
app.get('/', function(req, res){
    res.send('Hello, World! richard is an ambassador');
}) 

app.get("/about", (request , response)=>{
    response.send("This is about page")
})

app.get("/contact" , (request , response)=>{
    response.send("This is contact page")
})

// step 4: start listening on port 1000
app.listen(1000, function(){
    console.log('Server is up and running!');     
})