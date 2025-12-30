import { Nunito, Montserrat } from "next/font/google";
import "./globals.css";

const geistNunito = Nunito({
  variable: "--font-geist-nunito",
  subsets: ["latin"],
});

const geistMontserrat = Montserrat({
  variable: "--font-geist-montserrat",
  subsets: ["latin"],
});

export const metadata = {
  title: "Poke Api",
  description: "Hiring process app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistNunito.variable} ${geistMontserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
