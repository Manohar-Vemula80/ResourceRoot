import nodemailer from "nodemailer";
// const [EMAIL_USER, EMAIL_PASS] = [process.env.EMAIL_USER, process.env.EMAIL_PASS];

import dotenv from "dotenv";

dotenv.config(); // ✅ VERY IMPORTANT

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ✅ DEBUG ADD
transporter.verify((err, success) => {
  if (err) {
    console.log("❌ SMTP ERROR:", err);
  } else {
    console.log("✅ SMTP READY");
  }
});

const sendEmail = async (to, subject, text) => {
  try {
    console.log("📧 Sending email to:", to);

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
    });

    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Email error:", error);
  }
};

export default sendEmail;