import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    // Validate required fields
    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Get Gmail credentials from environment variables
    const gmailUser = process.env.GMAIL_USER || 'vedhamedicalserviceshyd1@gmail.com';
    const gmailPassword = process.env.GMAIL_APP_PASSWORD; // Gmail App Password

    // If no app password is set, return error with instructions
    if (!gmailPassword) {
      console.error('GMAIL_APP_PASSWORD environment variable is not set');
      return NextResponse.json(
        { 
          error: 'Email service not configured. Please set GMAIL_APP_PASSWORD environment variable.',
          instructions: 'To use Gmail, you need to create an App Password. Go to your Google Account settings, enable 2-Step Verification, then create an App Password for this application.'
        },
        { status: 500 }
      );
    }

    // Create transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    });

    // Email content
    const emailSubject = 'Booking Query';
    const emailBody = `
New Booking Query Received from Vedha Medical Services Website

Contact Details:
----------------
Name: ${name}
Phone: ${phone}
Email: ${email}

Message/Test Requirements:
---------------------------
${message}

---
This email was sent from the Vedha Medical Services contact form.
Timestamp: ${new Date().toLocaleString()}
    `.trim();

    // Send email
    const mailOptions = {
      from: `"Vedha Medical Services" <${gmailUser}>`,
      to: 'vedhamedicalserviceshyd1@gmail.com',
      subject: emailSubject,
      text: emailBody,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0284c7; border-bottom: 2px solid #0284c7; padding-bottom: 10px;">
            New Booking Query Received
          </h2>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1f2937; margin-top: 0;">Contact Details:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <h3 style="color: #1f2937; margin-top: 0;">Message/Test Requirements:</h3>
            <p style="white-space: pre-wrap; color: #4b5563;">${message}</p>
          </div>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
            <p>This email was sent from the Vedha Medical Services contact form.</p>
            <p>Timestamp: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Your message has been sent successfully! We will contact you soon.' 
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { 
        error: 'Failed to send email. Please try again later or contact us directly.',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
