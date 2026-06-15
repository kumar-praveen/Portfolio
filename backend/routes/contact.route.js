import express from "express";
import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

const router = express.Router();

// Configure email transporter once (outside route for reuse)
const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Create styled email template
const createEmailTemplate = ({ name, email, subject, message }) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      <div style="max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">📬 New Portfolio Contact</h1>
          <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 14px;">Someone has submitted a message through your portfolio</p>
        </div>

        <!-- Content -->
        <div style="padding: 30px;">
          <!-- Contact Details -->
          <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
            <h2 style="color: #333; font-size: 18px; margin: 0 0 15px 0; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Contact Details</h2>
            
            <div style="margin-bottom: 12px;">
              <strong style="color: #667eea; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Name</strong>
              <p style="color: #333; margin: 4px 0 0 0; font-size: 16px;">${name}</p>
            </div>

            <div style="margin-bottom: 12px;">
              <strong style="color: #667eea; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Email</strong>
              <p style="color: #333; margin: 4px 0 0 0; font-size: 16px;">
                <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
              </p>
            </div>

            <div style="margin-bottom: 0;">
              <strong style="color: #667eea; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Subject</strong>
              <p style="color: #333; margin: 4px 0 0 0; font-size: 16px; font-weight: 500;">${subject}</p>
            </div>
          </div>

          <!-- Message -->
          <div style="background: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px;">
            <h2 style="color: #333; font-size: 18px; margin: 0 0 15px 0; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Message</h2>
            <p style="color: #555; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background: #f8f9fa; padding: 20px 30px; text-align: center; border-top: 1px solid #e0e0e0;">
          <p style="color: #999; font-size: 12px; margin: 0;">
            This email was sent from your portfolio contact form.<br>
            © ${new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    const missingFields = [];
    if (!name?.trim()) missingFields.push("Name");
    if (!email?.trim()) missingFields.push("Email");
    if (!subject?.trim()) missingFields.push("Subject");
    if (!message?.trim()) missingFields.push("Message");

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing required fields: ${missingFields.join(", ")}`,
        fields: missingFields,
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    // Save to database
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    // Send email notification (non-blocking)
    const transporter = createTransporter();
    let emailSent = false;

    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
          to: process.env.MSG_SENDING_EMAIL,
          replyTo: email,
          subject: `📬 Portfolio: ${subject.substring(0, 50)}${subject.length > 50 ? "..." : ""}`,
          html: createEmailTemplate({ name, email, subject, message }),
          text: `
                New Contact Form Submission
                ===========================
                Name: ${name}
                Email: ${email}
                Subject: ${subject}
                Message: ${message}
          `.trim(),
        });
        emailSent = true;
      } catch (emailError) {
        console.error("Email notification failed:", {
          error: emailError.message,
          to: process.env.MSG_SENDING_EMAIL,
        });
      }
    }

    // Success response
    res.status(201).json({
      success: true,
      message: "Message received successfully!",
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        createdAt: contact.createdAt,
      },
      meta: {
        emailSent,
        emailConfigured: !!transporter,
      },
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        error: "Validation failed",
        details: messages,
      });
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(409).json({
        error: "Duplicate submission detected",
      });
    }

    // Log unexpected errors
    console.error("Contact form error:", {
      error: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });

    // Generic server error
    res.status(500).json({
      error: "Internal server error. Please try again later.",
      requestId: req.id || undefined,
    });
  }
});

export default router;
