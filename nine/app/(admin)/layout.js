import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Instagram ",
  description: "Admin Page:-Instagram-Lets Connect",
};

export default function AdminLayout({ children }) {
  return (
   <>
   <span>Logout Navbar</span>
   {children}
   
   </>
    
  );
}
