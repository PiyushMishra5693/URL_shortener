const express = require("express");
require('dotenv').config()
const {connectToMongoDB}= require("./connect.js")
const urlRoute = require("./routes/url.js");
const URL = require("./model/url.js");
const staticRouter = require("./routes/staticRouter.js")
const app = express();
const PORT=3000;
app.use(express.json());


app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 


app.set("view engine","ejs");

connectToMongoDB(process.env.MONGO_URI)
.then(()=> console.log("Connected to Mongodb"))
.catch((err)=> console.log(err.message));


app.use("/",staticRouter);
app.use("/url",urlRoute);
app.get("/",async(req,res)=>{
    const allUrls = await URL.find({});
   
    return res.render("home", { urls: allUrls, req });
})

app.listen(PORT,()=> console.log("Server running at port 3000"));