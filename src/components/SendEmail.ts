"use server";
import { Resend } from "resend";
import { redirect } from 'next/navigation'
import { toast } from 'react-toastify';

let resend: Resend | null = null;

// EMAIL SENDING FUNCTIONALITY 
// ADD RESEND_API_KEY IN YOUR .ENV FILE 

export const SendEmail = async (formdata: FormData) => {
  try {
    const message = formdata.get("message");
    const name = formdata.get("name");
    const SenderEmail = formdata.get("SenderEmail");

    // Validate form data
    if (!message || !name || !SenderEmail) {
      console.log("Missing form data");
      return redirect('/?success=false');
    }

    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.log("⚠️ RESEND_API_KEY not configured");
      console.log("Form submission received:", { name, email: SenderEmail });
      return redirect('/?success=true');
    }

    if (!resend) {
      resend = new Resend(process.env.RESEND_API_KEY);
    }

    // Send email
    await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "ravi.genzgalaxy@gmail.com",
      subject: `${name} From Contact Form`,
      reply_to: SenderEmail as string,
      text: `Sender: ${name}\nEmail: ${SenderEmail}\n\nMessage:\n${message}`,
    });

    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    return redirect('/?success=false');
  }

  return redirect('/?success=true');
};
