import nodemailer from "nodemailer"
 const transporter= nodemailer.createTransport({
      service:"gmail",

        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        }

        
    })
const sendEmail=async(email,otp)=>{


   
    const info = await transporter.sendMail({
          from: `"DevBlog"${process.env.EMAIL_USER}`,
        to: email,

        subject: "Verify your DevBlog account",

        html: `
            <h2>Welcome to DevBlog!</h2>
            <p>Your verification OTP is:</p>
            <h1>${otp}</h1>
            <p>This OTP expires in 5 minutes.</p>
        `
    })

      console.log("Preview URL:", nodemailer.getTestMessageUrl(info));

      return info

}

export {sendEmail}