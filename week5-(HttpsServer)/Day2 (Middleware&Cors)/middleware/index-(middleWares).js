const express = require("express")
const app = express()

/*
 "middleware" - functions that have access to the request object (req), response object (res), 
    and the next function in the application's request-response cycle. 
*/

app.use(function(req, res, next) {   // app.use makes middleware run every time a request hits the server..
    console.log("request received");
    next();
})

app.get("/sum", (req, res) => {    
    const a = parseInt(req.query.a);    // input through url (rout/?a=2&b=5)
    const b = parseInt(req.query.b);

    res.json({
        ans: a + b
    })
});

app.use(express.json) // "Common-Middleware" to parse the incoming JSON data

app.get("/multply", (req, res) => {
    const a = parseInt(req.body.a);     // input through body (incoming JSON data)..
    const b = parseInt(req.body.b);

    res.json({
        ans: a+b
    })
})

app.listen(3000)