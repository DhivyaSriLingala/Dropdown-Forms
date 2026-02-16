const express=require("express");
const dependency_route=express();
const bodyParser=require('body-parser');
const { body } = require("express-validator");
dependency_route.use(bodyParser.json());
dependency_route.use(bodyParser.urlencoded({extended:true}));

dependency_route.get('/get-countries',);
module.exports=dependency_route;