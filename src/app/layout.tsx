import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/organisms/Header";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Your Name - Personal Website",
  description: "Showcasing my skills, projects, and experiences as a [your role].",
  openGraph: {
    title: "Your Name - Personal Website",
    description: "Explore my portfolio, skills, and projects.",
    url: "https://yourwebsite.com", // Replace with your domain
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <ThemeProvider>
          <Header />
          <main className="container mx-auto py-8">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}