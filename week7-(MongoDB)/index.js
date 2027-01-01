const express = require("express")
const { UserModel, TodoModel } = require("./db");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");


const app = express()
const JWT_SECRET = "s3cret";

mongoose.connect("mongodb+srv://UjjwalChauhan:GYYUOEAHO1CwFimA@cluster0.0x4sxwu.mongodb.net/todo-database")

app.use(express.json())


app.post("/signup", (req, res) => {
    const email = req.body.email
    const password = req.body.password
    const name= req.body.name

    async function signUp() {
        await UserModel.create({    
            email: email,
            password: password,
            name: name
        })
        res.status(200).json({
            message: "Signed-Up Succesfully"
        })
    }
    signUp()
})



app.post("/signin", function(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    async function signin() {
        const user = await UserModel.findOne({
            email: email,
            password: password,
        })

        if (user) {
            const token = jwt.sign({
                id: user._id.toString()     // toString() converts the ObjectID (user._id) to string..
            }, JWT_SECRET)

            res.json({
                token
            })
        } else {
            res.status(403).json({
                message: "Incorrect creds"
            })
        }
    }
    signin()
})



const auth = function(req, res, next) {     // authentication middleware..
    const token = req.headers.authorization;

    const response = jwt.verify(token, JWT_SECRET);    // verifying the incomming token...

    if (response) {
        req.userId = response.id;   // To send data form the middleware.. (_id of the signed-in user)
        next();
    } else {
        res.status(403).json({
            message: "Incorrect creds"
        })
    }
}



app.post("/todos", auth, (req, res) => {
    const userId = req.userId   // _id of the signed-in user...
    const todoTxt = req.body.todoTxt
    const isDone = false

    async function createTodo() {
        await TodoModel.create({
            todoTxt: todoTxt,
            isDone: isDone,
            userID: userId
        })
        res.status(200).json({
            message: "todoAdded"
        })
    } 
    createTodo()   
})



app.get("/todos", (req, res) => {
    
}) 


app.listen(3000)