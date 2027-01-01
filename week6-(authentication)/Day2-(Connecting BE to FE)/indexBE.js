const express = require("express")
const jwt = require("jsonwebtoken")
const app = express()
const JWT_SECRET = "USER_APP";  // secret key to to sign and verify JSON Web Tokens (JWTs).

app.use(express.json())

let users = []

app.get("/", (req, res) => {        // Serves the FrontEnd at LocalHost3000
    res.sendFile(__dirname + "/public/index.html")
})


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
      
        res.send({     // sends the token back...
            token
        }) 
    } else {
        res.status(403).send({
            message: "Invalid Username or Password" 
        })
    }   
    console.log(users)
})



const auth = (req, res, next) => {      // middleware.. checks if user has been logged in or not
    const token = req.headers.token
    const decodedInfo = jwt.verify(token, JWT_SECRET)     // verifying the token by the JWS_SECRET key..
    
    if(decodedInfo) {
        req.username = decodedInfo.username     // To send data form the middleware
        next()
    } else {
        res.json({
            message: "You are not logged in"
        })
    }
}  

app.get("/me", auth, (req, res) => {
    let foundUser = null
    for (let i of users){
        if (i.username == req.username) { 
            foundUser = i
        }
    }

    if (foundUser) {
        res.json({      // sends the Username & Password of the user of the token..
            username: foundUser.username,
            password: foundUser.password
        })
    } else {
        res.send("Invalid")
    }
}) 

app.listen(3000) 
