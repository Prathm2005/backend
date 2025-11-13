const mongoose= require('mongoose');

mongoose.connect("mongodb+srv://Prathm_Mal:Prathm212005@cluster0.4a3ot.mongodb.net/Back_app")

const userSchema=mongoose.Schema({
    username:String,
    name:String,
    age:Number,
    email:String,
    password:String,
    posts:[{type:mongoose.Schema.Types.ObjectId, ref:"post"}],
})

module.exports=mongoose.model('user',userSchema);