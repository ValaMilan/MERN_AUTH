import User from "../models/userModel.js";

import { ErrorHandler } from "./error.js";
import jwt from 'jsonwebtoken'


const isAuthenticated = async(req , res , next) => {
    const {token} =  req.cookies;
    console.log("req.cookies: " , req.cookie, "\n" )
   
    if(!token) {
        return next(new ErrorHandler("User is not authenticated!" , 400))
    }

    console.log("token : " , token);

   const decoded =  jwt.verify(token , process.env.JWT_SECRET_KEY) ;

   console.log("decoded: " , decoded) ;

    req.user =  await User.findById(decoded.id);

   console.log("req.user is : " , req.user);

   next();



}

export default isAuthenticated;




