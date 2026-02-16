const express=require('express');

const cors=require('cors');
const bodyParser=require('body-parser');
const mongoose=require('mongoose');

main().catch(err=>console.log(err)); 
async function main(){
    await mongoose.connect('mongodb://localhost:27017/FormData');
    console.log('DB Connected');
}
const userSchema=new mongoose.Schema({
    FirstName:String,
    LastName:String,
    MobileNumber:Number,
    Email:String,
    Country:String,
    State:String,
    City:String
});
const User=mongoose.model('User',userSchema);
const server=express();
server.use(cors());
server.use(bodyParser.json());
server.post('/FormData',async(req,res)=>{
    let user=new User();
    user.FirstName=req.body.FirstName;
    user.LastName=req.body.LastName;
    user.MobileNumber=req.body.MobileNumber;
    user.Email=req.body.Email;
    user.Country=req.body.Country;
    user.State=req.body.State;
    user.City=req.body.City;
    const doc=await user.save();

    console.log(doc);
    res.json(doc);
})
server.get('/FormData',async(req,res)=>{
    const docs=await User.find({});
    res.json(docs)
})
server.listen(8080,()=>{
    console.log('server started')
})