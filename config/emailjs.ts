// EmailJS Configuration
// You need to sign up at https://www.emailjs.com/ and get these credentials

export const EMAILJS_CONFIG = {
  // Your EmailJS service ID (found in EmailJS dashboard under Email Services)
  SERVICE_ID: 'YOUR_SERVICE_ID',
  
  // Your EmailJS template ID (found in EmailJS dashboard under Email Templates)
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
  
  // Your EmailJS public key (found in EmailJS dashboard under Account > API Keys)
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
  
  // Your name that will appear in the email
  OWNER_NAME: 'Portfolio Owner'
};

// How to set up EmailJS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an email service (Gmail, Outlook, etc.)
// 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}, {{to_name}}
// 4. Get your public key from Account > API Keys
// 5. Replace the placeholder values above with your actual credentials 