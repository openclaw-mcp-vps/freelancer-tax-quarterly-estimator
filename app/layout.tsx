import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceTax — Quarterly Tax Estimator for Freelancers",
  description: "Calculate quarterly tax estimates for freelancers. Input income and expenses to get accurate quarterly tax payment estimates with 1099 tracking."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ebf81fa6-1ff7-45e0-b5f8-c5c761485237"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
