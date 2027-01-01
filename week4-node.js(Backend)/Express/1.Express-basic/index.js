const express = require('express')
const app = express()

app.get('/', (req, res) => { 
    // req (Request Object): This holds everything the client is sending to your server..
    // res (Respond Object): This holds what server replies with..
    res.send('Hi')     
})
              

app.get("/create", (req, res) => {
    res.send("HI!!")
})

app.post("/create", (req, res) => {
    res.send("there!!")
})

app.listen(3000) // port..
