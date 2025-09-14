const { Timestamp } = require("bson");
const { timeStamp } = require("console");
const mongoose = require("mongoose");
const { type } = require("os");


const urlSchema = new mongoose.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true
    },
    redirectUrl:{
        type:String,
        required:true
    },
    visitHistory:[{timestamps:{type:Number}}]
},{timestamps:true})


const URL = mongoose.model("URL",urlSchema);

module.exports = URL;