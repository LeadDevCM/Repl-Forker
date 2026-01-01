import { MailService } from '@sendgrid/mail';

const mailService = new MailService();

// Only set API key if available - allows app to run without email functionality
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface PartnerContactEmailParams {
  contactName: string;
  email: string;
  companyName: string;
  phone?: string;
  website?: string;
  message: string;
}

interface EmailSignupParams {
  email: string;
}

export async function sendEmailSignupNotification(params: EmailSignupParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.log("SendGrid API key not configured - email signup notification skipped");
    console.log("Email signup recorded:", params.email);
    return true; // Return true so signup still succeeds
  }

  try {
    const emailHtml = `
      <h2>New Email Signup - SxS World</h2>
      <p><strong>Email:</strong> ${params.email}</p>
      <p><strong>Signed up for:</strong> SxS World updates and announcements</p>
      <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
      <hr>
      <p><em>This signup was submitted through the SxS World homepage.</em></p>
    `;

    await mailService.send({
      to: ['admin@cedarcitywebdesign.com', 'Lance@sxsworld.com'],
      from: 'noreply@sxsworld.com',
      subject: `New SxS World Email Signup: ${params.email}`,
      text: `New Email Signup\n\nEmail: ${params.email}\nSigned up for SxS World updates\nDate: ${new Date().toLocaleDateString()}`,
      html: emailHtml,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email signup notification error:', error);
    return false;
  }
}

export async function sendPartnerContactEmail(params: PartnerContactEmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.log("SendGrid API key not configured - partner contact email skipped");
    console.log("Partner contact recorded:", params.companyName, params.email);
    return true; // Return true so contact form submission still succeeds
  }

  try {
    const emailHtml = `
      <h2>New Partner Inquiry - SxS World</h2>
      <p><strong>Contact Name:</strong> ${params.contactName}</p>
      <p><strong>Company:</strong> ${params.companyName}</p>
      <p><strong>Email:</strong> ${params.email}</p>
      ${params.phone ? `<p><strong>Phone:</strong> ${params.phone}</p>` : ''}
      ${params.website ? `<p><strong>Website:</strong> ${params.website}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${params.message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><em>This inquiry was submitted through the SxS World partner form.</em></p>
    `;

    await mailService.send({
      to: ['Admin@cedarcitywebdesign.com', 'Lance@sxsworld.com'],
      from: 'noreply@sxsworld.com',
      subject: `New Partner Inquiry from ${params.companyName}`,
      text: `New Partner Inquiry\n\nContact: ${params.contactName}\nCompany: ${params.companyName}\nEmail: ${params.email}\n${params.phone ? `Phone: ${params.phone}\n` : ''}${params.website ? `Website: ${params.website}\n` : ''}Message: ${params.message}`,
      html: emailHtml,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}
