const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.use(cookieParser()); 

//    //encrypt,decrypt
// app.get('/', (req, res)=>{
//     bcrypt.genSalt(10, function(err, salt) {
//     bcrypt.hash("Sampat@123", salt, function(err, hash) {
//         console.log(hash);
//         // Store hash in your password DB.
//     });
// });
// });
   //jwt
app.get('/', (req, res)=>{
let token = jwt.sign({email: "sampat@example.com"}, "secret");
res.cookie("token", token);
res.send("done");
});

app.get('/read', (req, res)=>{
    let data = jwt.verify(req.cookies.token, "secret");
    console.log(data);
});

app.listen(3000);