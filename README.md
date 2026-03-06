# 🌐 Personal Portfolio Website – Built with Next.js

This is my personal developer portfolio built using Next.js, showcasing my projects, skills, experience, and certifications in a modern, high-performance web application.

The website is optimized for:

⚡ Fast loading with server-side rendering & static generation

📱 Fully responsive design across all devices

🎨 Clean, modern UI with smooth animations

🔐 Secure and scalable deployment

I’ve also connected a custom personal domain to give the portfolio a professional identity and easy accessibility:

👉 [rupakgunturu.online](https://rupakgunturu.online)

This portfolio serves as a central hub to highlight my full-stack development journey and continuously evolving technical skills.

## ✨ Features

- **About Me**: Brief introduction, bio, and hobbies.
- **Skills**: Showcases technical skills, programming languages, frameworks, and tools.
- **Experience/Education**: Highlights educational background and relevant experience.
- **Projects**: Display of featured projects with descriptions, tags, and links.
- **Contact Form**: Integrated contact form using [Resend](https://resend.com/) for email delivery.
- **Responsive Design**: Tailored for both desktop and mobile viewing.
- **SEO Optimized**: Metadata and Open Graph tags set up for better visibility.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/), [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/), Devicons
- **Email Service**: [Resend](https://resend.com/)
- **Language**: TypeScript

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/RupakGunturu/portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

### Environment Variables

To use the contact form, you need to set up a Resend API key.

1. Create a `.env.local` or `.env` file in the root of the project.
2. Add your Resend API key:
   ```env
   RESEND_API_KEY=your_resend_api_key_here
   ```

*(See `.env.sample` for reference).*

### Running the Development Server

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📂 Project Structure

- `src/app/` - Next.js App Router pages and layouts.
- `src/components/` - Reusable UI components (Navbar, Footer, Cards, etc.).
- `src/config/` - Configuration files. `portfolio.config.ts` acts as the single source of truth for all content displayed on the site.
- `public/` - Static assets like images and fonts.

## ⚙️ Customization

To make this portfolio your own, simply edit the `src/config/portfolio.config.ts` file. This configuration file contains all the personal information, skills, projects, and social links. The application dynamically renders the content based on this file.

## 👨‍💻 Author

**Rupak Gunturu**

- GitHub: [@RupakGunturu](https://github.com/RupakGunturu)
- LinkedIn: [Rupak Gunturu](https://www.linkedin.com/in/rupak-gunturu-52568a2b9)

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
