# Email Setup Instructions

## Gmail Configuration for Contact Form

The contact form uses Gmail SMTP to send emails in the background. To enable this functionality, you need to set up a Gmail App Password.

### Steps to Set Up Gmail App Password:

1. **Enable 2-Step Verification** (if not already enabled):
   - Go to your Google Account: https://myaccount.google.com/
   - Navigate to **Security** section
   - Enable **2-Step Verification**

2. **Create an App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Or navigate to: Security > 2-Step Verification > App passwords
   - Select **Mail** as the app
   - Select **Other (Custom name)** as the device
   - Enter "Vedha Medical Services" as the name
   - Click **Generate**
   - Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

3. **Create Environment File**:
   - Create a file named `.env.local` in the root directory
   - Add the following content:
   ```
   GMAIL_USER=udayabdm368@gmail.com
   GMAIL_APP_PASSWORD=your_16_character_app_password_here
   ```
   - Replace `your_16_character_app_password_here` with the actual app password (remove spaces)

4. **Restart the Development Server**:
   - Stop the current server (Ctrl+C)
   - Run `npm run dev` again

### Important Notes:

- **Never commit `.env.local` to version control** (it's already in `.gitignore`)
- The App Password is different from your regular Gmail password
- If you change your Gmail password, you'll need to create a new App Password
- The email will be sent to: `udayabdm368@gmail.com`
- Subject: "Booking Query"

### Testing:

After setup, test the contact form by:
1. Fill out the form with test data
2. Click "Send Message"
3. Check the email inbox at `udayabdm368@gmail.com`

### Troubleshooting:

- **"Email service not configured"**: Make sure `.env.local` exists and contains both `GMAIL_USER` and `GMAIL_APP_PASSWORD`
- **"Authentication failed"**: Verify the App Password is correct and 2-Step Verification is enabled
- **"Connection timeout"**: Check your internet connection and firewall settings

