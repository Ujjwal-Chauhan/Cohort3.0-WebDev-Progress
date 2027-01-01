const fs = require("fs")
const express = require("express")
const app = express()

app.get("/", (req, res) => {
    let todos = JSON.parse(fs.readFileSync("todo.json", "utf-8"))
    res.send(todos.map(todo => todo.todoTxt))
})


app.use(express.json())     // "middleware" to parse the incoming JSON data..

// Add Todo....
app.post("/addTodo", (req, res) => {
    let todos = JSON.parse(fs.readFileSync("todo.json", "utf-8"))
    
    const todoTxt = req.body.todoTxt      // incomming data from post request..
    let id = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1
    let newtodo = {
        "id": id,
        "todoTxt": todoTxt
    }
    todos.push(newtodo)
    fs.writeFileSync("todo.json",JSON.stringify(todos, null, 2))  

    res.send("Todo added")
})

app.listen(3000) 