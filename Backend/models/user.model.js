import {mongoose} from "mongoose";

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    profilePicture:{
        type:String,
        default:"Default.jpg",
    },
   createdAt:{
    type:Date,
    default:Date.now,
   },
    active:{
        type:Boolean,
        default:true,
    },
    token:{
        type:String,
        deafult:"",
    }
})
const User=mongoose.model("User",UserSchema);
export default User;  