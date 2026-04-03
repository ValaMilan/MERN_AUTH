import nodeMailer from 'nodemailer';

export const sendEmail = async({email , subject , message }) => {
   
    try {
         const transporter = nodeMailer.createTransport({
    host: process.env.SMTP_HOST,
    service: process.env.SMTP_SERVICE,
    port: process.env.SMTP_PORT,
    auth: {
        user: process.env.USER_MAIL,
        pass: process.env.USER_PASSWORD,
    }
   }) ;

    
   await transporter.verify()   // verify connection
   

 const options = {
    from: process.env.USER_MAIL , 
    to: email, 
    subject , 
    html: message,
 }

 const info =  await  transporter.sendMail(options) ;

 console.log("✅ Email sent: " , info.messageId)

   return {
    success: true , message: `verification code sent successfully to ${email}`
   }

    }catch(error) {
        console.error ("❌ Email error " , error.message) ;
        throw new Error(error.message);
       
    }

} 
