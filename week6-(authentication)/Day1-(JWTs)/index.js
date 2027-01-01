const express = require("express")
const jwt = require("jsonwebtoken")
const app = express()
const JWT_SECRET = "USER_APP";  // secret key to to sign and verify JSON Web Tokens (JWTs).

app.use(express.json())


let users = []

app.post("/signup", (req, res) => {
    const userName = req.body.userName 
    const userPassword = req.body.userPassword

    users.push({
        username : userName,
        password : userPassword
    })
    res.send("user signed up")
})


app.post("/signin", (req, res) => {
    const userName = req.body.userName 
    const userPassword = req.body.userPassword
    
    const user = users.find((user) => (user.username === userName && user.password === userPassword))

    if(user) {
        token = jwt.sign({
            username: userName
        },JWT_SECRET)
      
        res.send({
            token
        })
    } else {
        res.status(403).send({
            message: "Invalid Username or Password"
        })
    }   
    console.log(users)
})


app.get("/me", (req, res) => {
    const token = req.headers.token
    const decodedInfo = jwt.verify(token, JWT_SECRET) // {username: ujjwalschauhan}
    const user = decodedInfo.username

    let foundUser = null
    for (let i of users){
        if (i.username == user) { 
            foundUser = i
        }
    }

    if (foundUser) {
        res.json({
            username: foundUser.username,
            password: foundUser.password
        })
    } else {
        res.send("Invalid")
    }
})

app.listen(3000)

