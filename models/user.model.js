import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim:true,
    },
    email:{
        type: String,
        required: true,
        trim:true,
        unique:true,
        lowercase:true,
        match: [/\S+@\S+\.\S+/, "Email is invalid"],


    },
    phone:{
        type: String,
        required: true,
        trim:true,
        unique:true,
    },
    password:{
        type: String,
        required: [true, 'password is required'],
    },
    isAdmin:{
        type: Boolean,
        default: false,
    },
    street:{
        type: String,
        default: ''
    },
    apartment:{
        type: String,
        default: '',
    },
    zip:{
        type: String,
        default: '',
    }
},
{timestamps: true})

userSchema.pre("save", async function() {
    if (!this.isModified("password")) 
        return next();
    this.password = await bcrypt.hash(this.password, 10); 
})

//thys method is used to compare the password on login

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const user = mongoose.model('user', userSchema )
export default user