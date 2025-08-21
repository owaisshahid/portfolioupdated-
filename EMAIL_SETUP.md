# Email Setup Guide for Contact Form

This guide will help you set up EmailJS to enable the contact form functionality in your portfolio website.

## What is EmailJS?

EmailJS is a service that allows you to send emails directly from JavaScript without needing a backend server. It's perfect for portfolio websites and other static sites.

## Step-by-Step Setup

### 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### 2. Add an Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the authentication steps for your chosen provider
5. Note down the **Service ID** (you'll need this later)

### 3. Create an Email Template

1. In your EmailJS dashboard, go to "Email Templates"
2. Click "Create New Template"
3. Design your email template with the following variables:
   - `{{from_name}}` - The sender's name
   - `{{from_email}}` - The sender's email
   - `{{message}}` - The message content
   - `{{to_name}}` - Your name (will be set to "Portfolio Owner")

4. Set the subject line (e.g., "New Contact Form Message from {{from_name}}")
5. Set the recipient email to your email address
6. Save the template and note down the **Template ID**

### 4. Get Your Public Key

1. In your EmailJS dashboard, go to "Account" → "API Keys"
2. Copy your **Public Key**

### 5. Update the Configuration

1. Open `config/emailjs.ts` in your project
2. Replace the placeholder values with your actual credentials:

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'your_actual_service_id_here',
  TEMPLATE_ID: 'your_actual_template_id_here',
  PUBLIC_KEY: 'your_actual_public_key_here',
  OWNER_NAME: 'Your Actual Name' // Replace with your name
};
```

### 6. Test the Contact Form

1. Start your development server: `npm run dev`
2. Navigate to the contact section
3. Fill out the form and click "Send Message"
4. Check your email to see if the message was received

## Free Tier Limitations

EmailJS free tier includes:
- 200 emails per month
- Basic email templates
- Standard support

For more emails or advanced features, consider upgrading to a paid plan.

## Troubleshooting

### Common Issues:

1. **"Failed to send message" error**
   - Check if your EmailJS credentials are correct
   - Verify your email service is properly connected
   - Check the browser console for detailed error messages

2. **Emails not received**
   - Check your spam/junk folder
   - Verify the recipient email in your template
   - Ensure your email service is active

3. **Template variables not working**
   - Make sure you're using the exact variable names: `{{from_name}}`, `{{from_email}}`, `{{message}}`, `{{to_name}}`
   - Check that the template is saved and published

### Need Help?

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: [https://www.emailjs.com/support/](https://www.emailjs.com/support/)

## Security Notes

- The public key is safe to expose in client-side code
- EmailJS handles the actual email sending on their servers
- Your private credentials (service connection) are never exposed to users
- Consider implementing rate limiting or CAPTCHA for production use

## Alternative Solutions

If you prefer not to use EmailJS, you could also:
- Use Netlify Forms (if hosting on Netlify)
- Use Formspree
- Set up a simple backend API with Node.js/Express
- Use AWS Lambda functions

EmailJS is recommended for its simplicity and ease of setup. 