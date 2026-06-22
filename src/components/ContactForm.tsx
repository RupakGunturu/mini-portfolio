import { Input } from "@/components/ui/input";
import { SendEmail } from "./SendEmail";

const ContactForm = () => {
  return (
    <div className="w-full">
      <form
        action={async (FormData) => {
          "use server";
          await SendEmail(FormData);
        }}
        className="flex flex-col gap-6"
      >
        {/* Name + Email row */}
        <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="font-poppins text-[9px] tracking-[0.3em] uppercase text-muted-foreground"
            >
              Full Name
            </label>
            <Input
              type="text"
              name="name"
              id="name"
              required
              placeholder="  Naruto Uzumaki  "
              className="contact-field-1 rounded-none border-0 border-b border-[hsl(var(--primary-sky))]/30 bg-transparent px-0 py-3 font-poppins text-sm placeholder:text-[hsl(var(--primary-sky))]/50 placeholder:font-light focus-visible:ring-0 focus-visible:border-[hsl(var(--primary-sky))] transition-colors"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="font-poppins text-[9px] tracking-[0.3em] uppercase text-muted-foreground"
            >
              Email
            </label>
            <Input
              type="email"
              name="SenderEmail"
              id="email"
              required
              placeholder="  Naruto@gmail.com  "
              className="contact-field-2 rounded-none border-0 border-b border-[hsl(var(--primary-sky))]/30 bg-transparent px-0 py-3 font-poppins text-sm placeholder:text-[hsl(var(--primary-sky))]/50 placeholder:font-light focus-visible:ring-0 focus-visible:border-[hsl(var(--primary-sky))] transition-colors"
            />
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="font-poppins text-[9px] tracking-[0.3em] uppercase text-muted-foreground"
          >
            Message
          </label>
          <textarea
            name="message"
            id="message"
            required
            rows={5}
            placeholder="  Tell me about your project, goals ...  "
            className="contact-field-3 resize-none border-0 border-b border-[hsl(var(--primary-sky))]/30 bg-transparent px-0 py-3 font-poppins text-sm placeholder:text-[hsl(var(--primary-sky))]/50 placeholder:font-light focus:outline-none focus:border-[hsl(var(--primary-sky))] transition-colors"
          />
        </div>

        {/* Submit */}
        <div className="flex items-center gap-5 pt-2">
          <button
            type="submit"
            className="group flex items-center gap-3 bg-primary text-primary-foreground font-poppins text-[10px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-[hsl(var(--primary-sky))] transition-colors duration-300"
          >
            Send Message
            <span className="w-5 h-5 border border-primary-foreground/30 rounded-full flex items-center justify-center text-[10px] group-hover:rotate-45 transition-transform duration-300">
              ↗
            </span>
          </button>
          <span className="font-poppins text-[10px] text-muted-foreground leading-relaxed">
            No spam.<br />Reply within 24h.
          </span>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;

