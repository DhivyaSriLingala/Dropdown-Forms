const express=require('express')
const mongoose=require('mongoose')
const app=express();
const port=8000

app.use(express.urlencoded({extended:true}));

mongoose.connect("mongodb://localhost:27017/UserData")
.then(()=>{
    console.log("Database Connection Done")
}).catch(()=>{
    console.log("Something went Wrong")
})
const User=require("./model/user")

app.set("view engine",'js')
app.get("/",(req,res)=>{
    res.render("App")
})

app.post("/",(req,res)=>{
    const user=req.body
    console.log(req.body)
})

app.listen(port,()=>{
    console.log(`App listening on port ${port}`)
})