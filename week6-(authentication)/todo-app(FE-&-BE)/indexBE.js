const express = require("express")
const path = require('path');
const jwt = require("jsonwebtoken")
const app = express()
const JWT_SECRET = "USER_APP"

let users = []

/*  Data Format:

    let users = [{
        username: ujjwal,
        password: "hi",
        todos: [{
            todoId: 1,
            todoTxt: "Hit Gym"
            completed: false
        }, {
            todoId: 2,
            todoTxt: "10000 steps"
            completed: false
        }]
    }]  
*/


app.use(express.json())     // middleware to parse the incomming json data

app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req,res) => {
    res.sendFile(__dirname + "/public/index(login).html")
})



// Login-&-Signup....

app.post("/signup", (req, res) => {
    const username = req.body.username
    const password = req.body.password
    
    const user = {
        username: username,
        password : password
    }

    users.push(user)
    res.status(200).send("Signed up")
    console.log(users)
})
 

app.post("/login", (req, res) => {
    const username = req.body.username
    const password = req.body.password

    const user =  users.find((user) => (user.username === username && user.password === password))

    if (user) {
        token = jwt.sign({
            username : username
        }, JWT_SECRET)

        res.send({
            token
        })
    } else {
        res.status(403).send({
            message: "Invalid Username or Password"
        })
    }
})



// Verification...

const authentication = function (req, res, next) {      // middleware... (To verify token)
    const token = req.headers.token

    if(!token) {
        return res.status(401).send("Token Missing")
    } 

    try{
        const decode = jwt.verify(token, JWT_SECRET)

        const user = users.find((user) => user.username === decode.username)

        if (!user) {
            return res.status(403).send("Invalid credentials");
        } 
            
        req.user = user    // To send data form the middleware.. (logedin user profile...)
        next()

    } catch(err) {
        return res.status(403).send("Invalid token");    
    }   
}


app.get("/verify", authentication, (req, res) => {      // verify if the user is already logedin (veryfying the token) [Frontend Should send token in headers..]
    if(req.user) {  
        return res.status(200).send("Token verified")
    } else {
        return res.status(403).send("Invalid token")
    }
})



// Todos....

idCounter = 0

// Loading existing todos
app.get("/todos", authentication, (req, res) => {
    const user = req.user       // logedin user profile...

    if(user.todos){
        res.json(
            user.todos
        )
    } else { 
        res.json({
            message: undefined
        })    
    }
})


// Adding Todo through frontend
app.post("/todos", authentication, (req, res) => {
    const user = req.user       // logedin user profile...

    const todoTxt = req.body.todoTxt   // TodoTxt from the frontend... 

    const todo = {
        todoId: idCounter++,
        todoTxt: todoTxt,
        completed: false,
    }

    // Appending Todo to the user profile..
    if(user.todos) {
        user.todos.push(todo)
    } else {
        user["todos"] = [todo]
    }

    res.json(todo)
    console.log(todo)
})


app.delete(`/delete-todo/:id`, authentication, (req, res) => {
    const id = parseInt(req.params.id)  // parseInt => Change the incomming "string" through URL to "number"..
    const user = req.user
    const todos = user.todos

    const deletingTodoIndex = todos.findIndex((todo) => todo.todoId === id)

    if (deletingTodoIndex !== -1) {     // findIndex returns "true" OR "-1"..
        todos.splice(deletingTodoIndex, 1)
    res.status(204).send(); 
    } else {
        res.status(404).json({ message: 'Todo not found' });
    }
})

app.listen(3000)  