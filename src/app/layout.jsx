import { Poppins } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/Components/ToastProvider";
import SmoothScroll from "@/Components/SmoothScroll";



const poppins= Poppins({
  subsets:['latin'],
  weight:['400','600','700','800','900']
})
export const metadata = {
  title: "Portfolio | Rakibul Islam",
  description: "Personal portfolio of rakibul Islam",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.className} h-full antialiased `}
    >
      <body className="min-h-full flex flex-col "><SmoothScroll>{children}</SmoothScroll>
        <ToastProvider></ToastProvider>
      </body>
    </html>
  );
}
