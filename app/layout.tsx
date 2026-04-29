import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite Global Access | Private Luxury Travel Concierge",
  description:
    "Elite Global Access is a private luxury travel and lifestyle concierge. Membership is by application or referral only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
