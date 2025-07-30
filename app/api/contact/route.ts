import { type NextRequest, NextResponse } from "next/server"

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Phone validation regex (international format)
const phoneRegex = /^[+]?[1-9][\d]{0,15}$/

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json()
    const { name, email, phone, message, subject } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 })
    }

    // Validate email format
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address" }, { status: 400 })
    }

    // Validate phone if provided
    if (phone && !phoneRegex.test(phone.replace(/[\s\-$$$$]/g, ""))) {
      return NextResponse.json({ error: "Please provide a valid phone number" }, { status: 400 })
    }

    // Validate message length
    if (message.length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters long" }, { status: 400 })
    }

    // Check for required environment variables
    if (!process.env.MAILTRAP_TOKEN) {
      console.error("Missing MAILTRAP_TOKEN environment variable")
      return NextResponse.json({ error: "Email service is not configured. Please try again later." }, { status: 500 })
    }

    // Dynamic import of nodemailer to avoid issues
    let nodemailer
    try {
      const nodemailerModule = await import("nodemailer")
      nodemailer = nodemailerModule.default || nodemailerModule
    } catch (importError) {
      console.error("Failed to import nodemailer:", importError)
      return NextResponse.json({ error: "Email service is temporarily unavailable" }, { status: 500 })
    }

    // Create transporter with Mailtrap configuration
    const transporter = nodemailer.createTransporter({
      host: "live.smtp.mailtrap.io",
      port: 587,
      secure: false,
      auth: {
        user: "api",
        pass: process.env.MAILTRAP_TOKEN,
      },
    })

    // Verify SMTP connection
    try {
      await transporter.verify()
    } catch (verifyError) {
      console.error("SMTP connection failed:", verifyError)
      return NextResponse.json({ error: "Email service connection failed. Please try again later." }, { status: 500 })
    }

    const contactEmail = process.env.CONTACT_EMAIL || "hello@fredfafa.com"
    const emailSubject = subject || `New Contact Form Message from ${name}`

    // HTML email template for notification
    const notificationHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Contact Form Submission</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #fbbf24, #f59e0b); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #555; }
            .value { background: white; padding: 10px; border-radius: 4px; margin-top: 5px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
            .button { display: inline-block; background: #fbbf24; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; margin: 5px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🚀 New Contact Form Submission</h2>
              <p>You have received a new message through your portfolio contact form.</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">👤 Name:</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value">${email}</div>
              </div>
              ${
                phone
                  ? `
              <div class="field">
                <div class="label">📱 Phone:</div>
                <div class="value">${phone}</div>
              </div>
              `
                  : ""
              }
              <div class="field">
                <div class="label">💬 Message:</div>
                <div class="value">${message.replace(/\n/g, "<br>")}</div>
              </div>
              <div style="margin-top: 20px;">
                <a href="mailto:${email}" class="button">Reply via Email</a>
                ${phone ? `<a href="tel:${phone}" class="button">Call ${name}</a>` : ""}
              </div>
            </div>
            <div class="footer">
              <p>This message was sent from your portfolio contact form.</p>
              <p>Timestamp: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Plain text version for notification
    const notificationText = `
      New Contact Form Submission
      
      Name: ${name}
      Email: ${email}
      ${phone ? `Phone: ${phone}` : ""}
      
      Message:
      ${message}
      
      Sent: ${new Date().toLocaleString()}
    `

    // HTML email template for auto-reply
    const autoReplyHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank you for your message</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #fbbf24, #f59e0b); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
            .highlight { background: #fff3cd; padding: 15px; border-radius: 4px; margin: 15px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>✈️ Thank You, ${name}!</h2>
              <p>Your message has been received</p>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
              
              <div class="highlight">
                <strong>📋 Your Message Summary:</strong><br>
                <strong>Subject:</strong> ${emailSubject}<br>
                <strong>Sent:</strong> ${new Date().toLocaleString()}
              </div>
              
              <p>I typically respond within 24-48 hours. In the meantime, feel free to:</p>
              <ul>
                <li>🌐 Check out my latest projects on my portfolio</li>
                <li>💼 Connect with me on LinkedIn</li>
                <li>📱 Follow my work on social media</li>
              </ul>
              
              <p>Looking forward to connecting with you!</p>
              <p>Best regards,<br><strong>Fred Fafa</strong><br>Front-end Developer</p>
            </div>
            <div class="footer">
              <p>This is an automated response. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Plain text version for auto-reply
    const autoReplyText = `
      Hi ${name},
      
      Thank you for reaching out! I've received your message and will get back to you as soon as possible.
      
      Your Message Summary:
      Subject: ${emailSubject}
      Sent: ${new Date().toLocaleString()}
      
      I typically respond within 24-48 hours.
      
      Best regards,
      Fred Fafa
      Front-end Developer
      
      ---
      This is an automated response. Please do not reply to this email.
    `

    // Send notification email to you
    const notificationInfo = await transporter.sendMail({
      from: `"Portfolio Contact Form" <noreply@fredfafa.com>`,
      to: contactEmail,
      subject: emailSubject,
      text: notificationText,
      html: notificationHtml,
      replyTo: email,
    })

    // Send auto-reply to the user
    const autoReplyInfo = await transporter.sendMail({
      from: `"Fred Fafa" <noreply@fredfafa.com>`,
      to: email,
      subject: `Re: ${emailSubject}`,
      text: autoReplyText,
      html: autoReplyHtml,
    })

    console.log("Notification email sent:", notificationInfo.messageId)
    console.log("Auto-reply email sent:", autoReplyInfo.messageId)

    return NextResponse.json({
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
      details: {
        notificationSent: !!notificationInfo.messageId,
        autoReplySent: !!autoReplyInfo.messageId,
        timestamp: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Contact form error:", error)

    // Return user-friendly error message
    return NextResponse.json(
      {
        error: "Sorry, there was an issue sending your message. Please try again later or contact me directly.",
        details: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    )
  }
}
