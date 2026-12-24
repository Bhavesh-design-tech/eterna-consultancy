import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  // Resolves canonical/OG URLs absolutely; set NEXT_PUBLIC_SITE_URL to the production domain before launch.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Eterna Solution | IT Recruitment and Staffing",
    template: "%s | Eterna Solution",
  },
  description:
    "IT recruitment and staffing solutions for US businesses and technology professionals.",
  applicationName: "Eterna Solution",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
