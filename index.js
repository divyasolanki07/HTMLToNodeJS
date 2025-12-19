const express = require('express');
const ejs = require('ejs');
const bodyParser = require('body-parser');
const router = require('./routs/routers');


const webServer = express();

webServer.set('view engine', 'ejs');
//Middelware
webServer.use(express.static('assets'));
webServer.use(express.urlencoded({extended:true}));
// webServer.use('/', router.routers);
webServer.use('/', router);

webServer.listen(2000,(err)=>{
    if(!err){
        console.log("Server started at port 2000");
    }else{
        console.log("Error starting server: ", err);
    }
});