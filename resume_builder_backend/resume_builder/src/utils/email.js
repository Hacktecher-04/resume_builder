const nodemailer = require('nodemailer');

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
};

const sendOTPEmail = async (email) => {
  try {
    const otp = generateOTP();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"Verify Account" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your OTP for Password Reset',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px; border: 1px solid #ddd; border-radius: 5px; max-width: 600px; margin: auto;">
          <h2 style="color: #0056b3;">🔐 Password Reset Verification</h2>
          <p>Hello,</p>
          <p>You requested a password reset. Use the following One-Time Password (OTP) to complete the process:</p>
          <div style="text-align: center; margin: 20px 0;">
            <span style="display: inline-block; font-size: 24px; letter-spacing: 4px; color: #fff; background-color: #007bff; padding: 10px 20px; border-radius: 5px;">${otp}</span>
          </div>
          <p>This OTP is valid for 10 minutes. If you did not request this, please ignore this email.</p>
          <p>If you have any queries, please contact our support team.</p>
          <br>
          <p>Thanks,<br>The Support Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return otp;
  } catch (error) {
    throw new Error('Failed to send OTP');
  }
};

const sendDeleteNotification = async (email, message) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    const mailOptions = {
      from: `"Account Deletion" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Account Deletion Notification',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px; border: 1px solid #ddd; border-radius: 5px; max-width: 600px; margin: auto;">
          <h2 style="color: #d9534f;">Account Deletion Notification</h2>
          <p>Hello,</p>
          <p>This is to inform you that your account has been deleted by an administrator. The reason provided is:</p>
          <blockquote style="background-color: #f9f9f9; border-left: 5px solid #ccc; margin: 15px 0; padding: 10px 20px; font-style: italic;">
            <p style="margin: 0;">${message}</p>
          </blockquote>
          <p>If you believe this was a mistake or have any questions, please contact our support team.</p>
          <p>This is an automated message. Please do not reply.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return {
      success: true,
    }
  } catch (error) {
    throw new Error("Failed to send account deletion notification");
  }
}

const sendReportNotification = async (user, message) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    const mailOptions = {
      from: `"Report Notification" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: 'Report Notification',
      html: `        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px; border: 1px solid #ddd; border-radius: 5px; max-width: 600px; margin: auto;">
          <h2 style="color: #007bff;">Report Confirmation</h2>
          <p>Hello,</p>
          <p>This email is to confirm that your report has been successfully submitted. We appreciate you taking the time to report this issue.</p>
          <p>Here are the details of your report:</p>
          <ul>
            <li><strong>Report Number:</strong> ${message.reportNumber}</li>
            <li><strong>Reported By:</strong> ${user.username} (${user.email})</li>
            <li><strong>Report Details:</strong> ${message.reportDetails}</li>
          </ul>
          <p>Your report is currently awaiting approval. You will receive another email once it has been approved or resolved.</p>
          <p>Thank you for helping us maintain a safe and productive environment.</p>
          <p>This is an automated message. Please do not reply.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return {
      success: true,
    }
  } catch (error) {
    throw new Error("Failed to send report confirmation notification");
  }
}

const sendtemplateRejectedNotification = async (user, message) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"Resume builder Team" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "An Update on Your Template Submission",
      // --- Start of HTML Email Template ---
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 20px auto; border: 1px solid #ddd; border-radius: 10px; overflow: hidden;">
          <div style="background-color: #f8f8f8; padding: 20px; text-align: center;">
            <h1 style="color: #c0392b; margin: 0;">Template Submission Update</h1>
          </div>
          <div style="padding: 25px;">
            <p style="font-size: 16px;">Hi ${user.name || 'there'},</p>
            <p style="font-size: 16px;">
              Thank you for submitting your template to our platform. Our team has reviewed your submission, and unfortunately, it did not meet our guidelines at this time.
            </p>
            <p style="font-size: 16px;">
              Here is the feedback from our review team:
            </p>
            <div style="background-color: #fff5f5; border-left: 4px solid #c0392b; padding: 15px; margin: 20px 0; font-style: italic;">
              <p style="margin: 0;">${message}</p>
            </div>
            <p style="font-size: 16px;">
              We encourage you to review this feedback and our submission guidelines. You are welcome to make adjustments and resubmit your template for another review.
            </p>
            <p style="font-size: 16px;">
              Thank you for your understanding and contribution.
            </p>
            <p style="font-size: 16px; margin-top: 30px;">
              Best regards,<br>
              The C.V. Forge Team
            </p>
          </div>
          <div style="background-color: #f8f8f8; padding: 15px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} The Resume Builder. All rights reserved.</p>
          </div>
        </div>
      `
      // --- End of HTML Email Template ---
    };

    // You need to actually send the email
    await transporter.sendMail(mailOptions);
    return {
      success : true
    }

  } catch (error) {
    throw new Error("Failed to send rejected notification email.");
  }
};

module.exports = { sendOTPEmail, sendDeleteNotification, sendReportNotification, sendtemplateRejectedNotification };