import twilio from 'twilio'

  

const sendOtp = async(phone , message) => { 
      const client = twilio(process.env.TWILIO_SID , process.env.TWILIO_AUTH_TOKEN) ;
   
     console.log("reach inside the sendOtp");
    try {
          await   client.messages.create({
        from: process.env.TWILIO_PHONE_NUMBER,
        to: phone ,
       body: message,
      })

      console.log("✅ SMS sent" )
      
      return   {
        success: true , 
        message: `OTP sent successfully to ${phone}`
      }

    
    } catch(error) {
        console.error("❌ SMS ERROR" , error.message);

        throw new Error(error.message);
    }
}

export default sendOtp;

