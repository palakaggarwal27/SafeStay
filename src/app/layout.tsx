import type { Metadata } from "next";
import "./globals.css";
import { UserRoleProvider } from "@/context/UserRoleContext";

export const metadata: Metadata = {
  title: "SafeStay // Delhi Property Due-Diligence & Investigation Agency",
  description:
    "An adversarial, truth-first property intelligence platform providing verified due diligence, government compliance audits, and crowdsourced resident intel for student accommodations in Delhi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B0E14] text-gray-100 min-h-screen">
        <UserRoleProvider>
          {children}
        </UserRoleProvider>
      </body>
    </html>
  );
}
