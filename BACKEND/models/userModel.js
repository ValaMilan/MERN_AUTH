import mongoose  from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'

const userSchema = new mongoose.Schema({

    name: String , 
    email: String , 
    phone: String,
    password: {
        type: String , 
        minLength: [8, "Password must have at least 8 chars"],
        maxLength: [32, "Password cannot  have more than 32 chars"] ,
        select: false , 
    },
    accountVerified : {
        type: Boolean,
        default: false,
    },
    verificationCode: Number ,
    verificationCodeExpire: Date,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now
    },


   
});

  userSchema.pre("save" , async function() {
      if(!this.isModified("password")) {
        return;
      }

      this.password = await bcrypt.hash(this.password , 10);

  })

  userSchema.methods.comparePassword = async function(enteredPassword) {
   return  await bcrypt.compare(enteredPassword , this.password )
      
  }

  userSchema.methods.generateVerificationCode =  function() {
    function generateRandomFiveDigitNum() {
      const firstDigit = Math.floor(Math.random() * 9) + 1; // 1-9
      const remainingDigits = Math.floor(Math.random() * 10000)
        .toString()
        .padStart(4, "0"); 

        return parseInt(firstDigit + remainingDigits)
    }

    const verificationCode = generateRandomFiveDigitNum();
    this.verificationCode = verificationCode;
    this.verificationCodeExpire = Date.now() +  1000 * 60 * 5;

    return verificationCode;
  }

  userSchema.methods.generateToken = function () {
      return jwt.sign({id: this._id} , process.env.JWT_SECRET_KEY , {expiresIn: process.env.JWT_EXPIRE});

  }

  userSchema.methods.resetPassword =   function (password) {
    
     this.password = password;
     this.verificationCode = null;
     this.verificationCodeExpire = null;
  }

  
    userSchema.methods.generateResetPasswordToken = function () {
      console.log("inside the function reached!");
      
      const resetToken = crypto.randomBytes(20).toString("hex") ;

      const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex")

      this.resetPasswordToken = hashedToken;
      this.resetPasswordExpire  = Date.now() + 15 * 60  * 1000;

      return  resetToken;
  }

const User =  mongoose.model("usercollections" , userSchema);

export default User;   


