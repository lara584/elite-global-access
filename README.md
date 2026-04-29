# Elite Global Access Website

A Next.js + Tailwind landing page for Elite Global Access, positioned as a private luxury travel and lifestyle concierge by application or referral only.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000 to preview.

## Deploy to Vercel

1. Create a GitHub repository and upload these files.
2. Go to Vercel.com and choose **Add New Project**.
3. Import the GitHub repo.
4. Click **Deploy**.
5. In Vercel, go to **Settings → Domains** and add:
   - eliteglobalaccess.com
   - www.eliteglobalaccess.com
6. Update your domain DNS records where your domain is registered, following Vercel’s instructions.

## Change Inquiry Email

In `app/page.tsx`, update:

```ts
const inquiryEmail = "membership@eliteglobalaccess.com";
```

Recommended emails:
- membership@eliteglobalaccess.com
- concierge@eliteglobalaccess.com
- hello@eliteglobalaccess.com

## Notes

The application button currently opens the visitor’s email client. For a true form submission, connect a form service such as Formspree, Tally, Typeform, or Resend.
