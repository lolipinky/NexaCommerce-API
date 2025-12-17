import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,        // e.g., smtp.gmail.com
  port: process.env.EMAIL_PORT || 587,
  secure: false,                        // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,      // your email
    pass: process.env.EMAIL_PASS,      // your app password or email password
  },
});


transporter.verify((error, success) => {
  if (error) console.log("Email transporter error:", error);
  else console.log("Email transporter ready");
});
