

const sendToken = async(user , statusCode , message , res) => {

   try {
      const token =    await  user.generateToken() ;
  res.status(statusCode).cookie("token" , token , {expires: new Date(Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000) , httpOnly: true ,  } )

    .json({
        success: true , 
         user , 
         message , 
         token
    }) ; 
   }

   catch(error) {
    res.json({
      success: false ,
      "token" : token
    })
   }
}

export default sendToken;
