const mongoose=require('mongoose');
const dotenv=require('dotenv');
const app=require('./app');
dotenv.config();

mongoose.connect(process.env.MONGODB_URI.replace("<DB_PASSOWORD>",
    process.env.DB_PASSOWORD)
).then(()=>console.log("MOngo connected sucessfully")).catch((error)=>{
    console.log("mongodb error",error)
})
const port =process.env.PORT||5001;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
