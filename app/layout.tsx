import type { ReactNode } from "react";
import "../styles/globals.css";

export const metadata = {
  title: "Aoda Zhang — Full Stack Engineer",
  description:
    "Full Stack Engineer with 9+ years of experience, specializing in end-to-end delivery, scalable architecture, and AI-assisted engineering.",
  keywords: [
    "Aoda Zhang",
    "Full Stack Engineer",
    "React.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Microservices Architecture",
    "AI-assisted Engineering",
  ],
  authors: [{ name: "Aoda Zhang", url: "https://aoda.vercel.app" }],
  openGraph: {
    title: "Aoda Zhang — Full Stack Engineer",
    description:
      "9+ years of experience in end-to-end software delivery, scalable architecture, and AI-assisted engineering.",
    url: "https://aoda.vercel.app",
    siteName: "Aoda Zhang",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
