import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Public Complaints Portal",
  description: "Submit and track public complaints.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
