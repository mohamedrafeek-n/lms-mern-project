import nodemailer from "nodemailer";

const sendEmail = async (email, subject, message) => {
  console.log(process.env.SMTP_USERNAME);
console.log(process.env.SMTP_PASSWORD);
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    console.log("Sending mail...");

    await transporter.sendMail({
      from: process.env.SMTP_USERNAME,
      to: email,
      subject: subject,
      text: message,
    });

    console.log("Mail sent successfully");
  } catch (error) {
    console.log("Mail error:", error);
  }
};

export default sendEmail;