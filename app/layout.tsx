import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Voice Call Scheduler – Timezone Magic",
  description: "Schedule Discord voice calls with automatic timezone conversion and calendar reminders. Perfect for gaming clans, remote teams, and Discord communities."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="95dea5d2-a877-4335-9477-28a1907abe45"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
