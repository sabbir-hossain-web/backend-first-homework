const express = require('express')
const homeControler = require("./controlers/homeContolers")
const pass= require("./middleWares/middleWare")
const app = express()


app.use("/home", homeControler, pass);
app.listen(5000,() =>{
    console.log("server running");
    
});