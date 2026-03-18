import { Inter } from "next/font/google";
import "remixicon/fonts/remixicon.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dribbble - Discover the World's Top Designers",
  description: "Explore work from the most talented and accomplished designers ready to take on your next project.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased text-[#0d0c22]`}>
        {children}
      </body>
    </html>
  );
}
