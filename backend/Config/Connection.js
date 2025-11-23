const mongoose=require("mongoose")

const connectionString=process.env.DB_Connection

mongoose.connect(connectionString).then(res=>{
    console.log("Database Successfully Connected");
}).catch(error=>{
    console.log("MongoDB Connection Failed....");
    console.log(err);
})