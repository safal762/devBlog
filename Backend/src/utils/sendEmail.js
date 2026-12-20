import nodemailer from "nodemailer"

const sendEmail=async(email,otp)=>{
    const testAccount = await nodemailer.createTestAccount()

    const transporter= nodemailer.createTransport({
        host:"smtp.ethereal.email",
        port:587,
        secure:false,

        auth:{
            user:testAccount.user,
            pass:testAccount.pass
        }

        
    })
    const info = await transporter.sendMail({
          from: '"DevBlog" <devblog@example.com>',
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