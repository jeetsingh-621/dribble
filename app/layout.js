import { Mona_Sans } from "next/font/google";
import "remixicon/fonts/remixicon.css";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata = {
  title: "Dribbble - Discover the World's Top Designers",
  description: "Explore work from the most talented and accomplished designers ready to take on your next project.",
};

import SmoothScroll from "@/components/layout/SmoothScroll";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${monaSans.className} ${monaSans.variable} antialiased text-[#0d0c22]`}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
