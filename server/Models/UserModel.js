const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
    email: {
        type:  String, 
        unique: true
    } ,
    password:  {
        type:  String,
    },
    isVerified:{
        type:Boolean, 
        default: false
    },
    OTP_VerficationToken: {
        OTP: String, 
        expires: Date,
    },
    verificationToken: {
        token: String, 
        expires: Date,
    } 
});

module.exports = mongoose.model('User', UserSchema);