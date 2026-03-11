"use server";
import { Resend } from "resend";
import { redirect } from 'next/navigation'

// EMAIL SENDING FUNCTIONALITY 
// ADD RESEND_API_KEY IN YOUR .ENV FILE 

export const SendEmail = async (formdata: FormData) => {
  let success = false;

  try {
    const message = formdata.get("message");
    const name = formdata.get("name");
    const SenderEmail = formdata.get("SenderEmail");

    // Validate form data
    if (!message || !name || !SenderEmail) {
      console.log("Missing form data");
    } else if (!process.env.RESEND_API_KEY) {
      // No API key — log the submission and treat as success
      console.log("⚠️ RESEND_API_KEY not configured");
      console.log("Form submission received:", { name, email: SenderEmail });
      success = true;
    } else {
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "Contact Form <onboarding@resend.dev>",
        to: "ravi.genzgalaxy@gmail.com",
        subject: `${name} From Contact Form`,
        reply_to: SenderEmail as string,
        text: `Sender: ${name}\nEmail: ${SenderEmail}\n\nMessage:\n${message}`,
      });

      console.log("✅ Email sent successfully");
      success = true;
    }
  } catch (error) {
    console.error("Error sending email:", error);
  }

  // redirect() throws internally — must be called OUTSIDE try/catch
  redirect(`/?success=${success}`);
};
