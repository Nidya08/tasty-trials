require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./Config/Connection')
const router=require('./Router/router')
const cloudinary=require('./Config/cloudinary')

const tastyTrials=express()
tastyTrials.use(cors())
tastyTrials.use(express.json())
tastyTrials.use(router)

const PORT=3000 || process.env.PORT

tastyTrials.listen(PORT,()=>{
    console.log(`TastyTrials Server started running at PORT : ${PORT}`);
})

tastyTrials.get('/',(req,res)=>{
    res.status(200).send(`<h1 style="color:red">TastyTrials started running</h1>`) 
})