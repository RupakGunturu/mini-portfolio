import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SendEmail } from "./SendEmail";
import { Mail, User, MessageSquare } from "lucide-react";

const ContactForm = () => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 sm:px-0">
      <form
        action={async (FormData) => {
          "use server";
          await SendEmail(FormData);
        }}
        className="space-y-5 sm:space-y-6"
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Let&apos;s Connect</h2>
          <p className="text-sm sm:text-base text-gray-600">
            Have a question or want to work together? Drop me a message!
          </p>
        </div>

        {/* Name Field */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <User className="h-4 w-4 text-gray-400" />
            Name
          </Label>
          <Input
            type="text"
            name="name"
            id="name"
            required
            placeholder="Your name"
            className="w-full h-11 sm:h-12 px-4 bg-white border-gray-300 rounded-lg focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all text-sm sm:text-base"
          />
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Mail className="h-4 w-4 text-gray-400" />
            Email
          </Label>
          <Input
            type="email"
            name="SenderEmail"
            id="email"
            required
            placeholder="your.email@example.com"
            className="w-full h-11 sm:h-12 px-4 bg-white border-gray-300 rounded-lg focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all text-sm sm:text-base"
          />
        </div>

        {/* Message Field */}
        <div className="space-y-2">
          <Label htmlFor="message" className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-gray-400" />
            Message
          </Label>
          <textarea
            placeholder="Your message..."
            name="message"
            id="message"
            required
            rows={5}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg resize-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all text-sm placeholder:text-gray-400 focus-visible:outline-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full h-11 sm:h-12 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 text-sm sm:text-base"
        >
          Send Message
        </button>

        <p className="text-xs text-center text-gray-500 mt-3 sm:mt-4">
          I&apos;ll get back to you within 24 hours
        </p>
      </form>
    </div>
  );
};

export default ContactForm;
