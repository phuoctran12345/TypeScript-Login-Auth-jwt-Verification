const UserModel= require('../Models/UserModel')
const otp_generator = require('otp-generator')
const bcrypt = require('bcrypt')   // lên gg cài ; cái ni support hash passoword
const sendEmail = require('../EmailService/Email.js')
const jwt = require('jsonwebtoken')                                     //npm i jsonwebtoken

const register = async (req, res ) => {

    try { 
        console.log(req.body)

        const isUserExisting = await UserModel.findOne({email: req.body.email})

        if ( isUserExisting) {
            return res.status(400).json({message: `User with ${req.body.email} already exists`})
        }

        const verificationToken = otp_generator.generate(6, {
            upperCaseAlphabets: false,
            specialChars: false
        })

        const expires = new Date()
        expires.setMinutes(expires.getMinutes() + 5);

        const hashedPassword = await bcrypt.hash(req.body.password, 7)  //chỗ ni ăn CPU khá nhiều ; cho con số nó vừa th



        const newUser = await UserModel({
            email: req.body.email, 
            username: req.body.username, 
            password: hashedPassword,
            verificationToken: {
                token: verificationToken,
                expires: expires
            }
        })

        console.log(newUser);

        await newUser.save();


        const emailBody = `<p>Hãy xác thực email của bạn giùm cái!!!: <b>http://localhost:3000/verify/${verificationToken}</b></p>`

        const subject = `Verification Email` 

        try {
            await sendEmail(req.body.email, subject, emailBody)                              // chỗ ni hắn send mail nè bro 
        } catch (mailError) {
            console.log('Failed to send verification email:', mailError);
            return res.status(500).json({
                message: 'Failed to send verification email. Please try again later.'
            });
        }



        // Trả về success response
        res.status(201).json({
            message: "User registered successfully! Please check your email for verification.",
            user: {
                email: req.body.email,
                username: req.body.username
            }
        })

    } catch (error) {
        console.log('Ề ê chỗ ni lỗi nè khi register nè:', error);
        res.status(500).json({
            message: "Ề ê chỗ ni lỗi nè khi register nè",
            error: error.message
        });
    }

}



const login = async (req, res ) => {

    try {
        console.log(req.body);

        const isUserExisting = await UserModel.findOne({ email: req.body.email})
        
        console.log(isUserExisting);

        if (!isUserExisting) { 
            return res.status(400).json({message: `User with ${req.body.email} don't exists`})    // check người dùng không đăng nhập
        }

        if(!isUserExisting.isVerified) {
            return res.status(400).json({message: `User is not verified, Pleased clic the link in your email to verify`})
        }

        const isPasswordCorrect = await bcrypt.compare(req.body.password, isUserExisting.password)

        if(!isPasswordCorrect) {
            return res.status(400).json({message: `Invalid Credential || Lỗi ; login k hợp lệ`})
        }

        //==========================================================================================================
        // TẠO JWT(Json Web Token || lên đây mà down  npm i jsonwebtoken

        const jwtPayload = {
            id: isUserExisting._id            //lấy ra cái _id lúc đầu mongoose nó cho ra mà dùng 
        }

        const token = jwt.sign(jwtPayload, process.env.SECRET , {expiresIn: '5m'})

        res.json("Working sucessfully ");
    }catch (error) {
        res.json(error);
    }

}



const verifyUser = async (req, res) => {
    try {
        const { token } = req.params;

        const user = await UserModel.findOne(
            {
                'verificationToken.token': token,
                'verificationToken.expires': { $gt: new Date() }
            }
        )

        if (!user) { 
            return res.status(400).json({message: "Token INVALID or expired"})
        }

        if (user.isVerified) {
            return res.send("Account alredy verified sucessfully. Please Login")
        }

        user.isVerified = true;
        user.verificationToken = { token: null , expires: null};

        await user.save()

        return res.send("Account verified sucessfully");
    } catch (error) {
        console.log('Ề ê lỗi chỗ verifyUser' ,error);
        return res.status(500).json({message: "Lỗi xác thực account"});
    }
}


const resendVerification = async (req, res) => { 
    try {
          const { token } = req.params;

       const user = await UserModel.findOne(
            {
                'verificationToken.token': token,
                'isVerified': false
            }
        )

         const verificationToken = otp_generator.generate(6, {
            upperCaseAlphabets: false,
            specialChars: false
        })

        const expires = new Date()
        expires.setMinutes(expires.getMinutes() + 5);

        const hashedPassword = await bcrypt.hash(req.body.password, 7)  //chỗ ni ăn CPU khá nhiều ; cho con số nó vừa th

        user.verificationToken = {
            expires : expire,
            token: verificationToken
        }

        console.log(newUser);

        await user.save();


        const emailBody = `<p>Hãy xác thực email của bạn giùm cái!!!: <b>http://localhost:3000/verify/${verificationToken}</b></p>`

        const subject = `Verification Email` 

        try {
            await sendEmail(req.body.email, subject, emailBody)
        } catch (mailError) {
            console.log('Failed to send verification email:', mailError);
            return res.status(500).json({
                message: 'Failed to send verification email. Please try again later.'
            });
        }


        res.send( `Please check your email for a new verification link`,token)
    } catch (error) {
        console.log(error);
    }
      

}

const updateUser = async (req , res) => {
    try {
        console.log(req.user);
        res.json({ message: req.decodedData})
    } catch (error) {
        res.json({ message: `Some thing went wrong`})
    }
}



module.exports = {register , login , verifyUser , resendVerification , updateUser};