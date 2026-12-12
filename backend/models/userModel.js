import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema = mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ["user","admin"],
        default : "user"
    },
    password : {
        type : String,
        required : true
    }
},
{
    timestamps : true
})

userSchema.methods.comparePassword = function(plain){
    return bcrypt.compare(plain,this.password)
}


const Users = mongoose.model("users",userSchema)

export default Users