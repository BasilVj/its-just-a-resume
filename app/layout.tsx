import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { CreateResumeProvider } from "@/components/home/CreateResumeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "it's just a resume.",
  description: "All your resumes. Zero alignment tragedies.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-svh">
        <TooltipProvider>
          <CreateResumeProvider>{children}</CreateResumeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}

export default RootLayout;

