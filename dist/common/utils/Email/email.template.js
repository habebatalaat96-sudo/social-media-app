"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailTemplate = void 0;
const emailTemplate = (otp) => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Template</title>
</head>
<body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f4f4;">

  <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background:#ffffff; margin-top:20px; border-radius:8px; overflow:hidden;">
    
    <!-- Header -->
    <tr>
      <td style="background:#4CAF50; padding:20px; text-align:center; color:#ffffff;">
        <h1 style="margin:0;">Your App Name</h1>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="padding:30px; color:#333;">
        <h2>Hello, {{name}}</h2>
        
        <p>
          Thank you for using our service. Please use the code below to continue:
        </p>

        <!-- OTP Box -->
        <div style="text-align:center; margin:30px 0;">
          <span style="display:inline-block; padding:15px 30px; font-size:24px; letter-spacing:5px; background:#f1f1f1; border-radius:5px;">
           code: ${otp}
          </span>
        </div>

        <p>
          This code will expire in <strong>10 minutes</strong>.
        </p>

        <p>
          If you didn’t request this, please ignore this email.
        </p>

        <p style="margin-top:30px;">
          Regards,<br>
          <strong>Your Team</strong>
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background:#f1f1f1; text-align:center; padding:15px; font-size:12px; color:#777;">
        © 2026 Your Company. All rights reserved.
      </td>
    </tr>

  </table>

</body>
</html>`;
};
exports.emailTemplate = emailTemplate;
