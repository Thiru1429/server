import mongoose from "mongoose";

const schema = new mongoose.Schema({
    user_name : {type:String,required:true},
    user_age : {type:Number,required:true},
    user_email : {type:String,unique:true},
    user_course : {type:String,required:true},
    created_by : {type:String},
    updated_by : {type:String}

},{timestamps:true})

const mymodel = mongoose.model("mydatass",schema)

export default mymodel