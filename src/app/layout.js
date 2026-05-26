import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Manage Leads | GrowEasy",
  description: "Monitor lead status, assign tasks, and close deals faster.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-[#f8faf9] text-gray-900 font-sans overflow-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
