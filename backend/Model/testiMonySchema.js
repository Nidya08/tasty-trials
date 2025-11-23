const mongoose=require('mongoose')

const testiMonySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true,
        default:'Pending'
    },
})

const testimonys=mongoose.model('testimonys',testiMonySchema)
module.exports=testimonys