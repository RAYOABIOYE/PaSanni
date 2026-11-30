import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanni Abioye Family Reunion | Abioye Family Website",
  description:
    "The official website and heritage of the Sanni Abioye Family, hailing from the Gbagura section of Abeokuta, Ogun State, Nigeria.",
  keywords: [
    "Sanni Abioye",
    "Abioye Family",
    "Family Reunion",
    "Gbagura",
    "Abeokuta",
    "Yoruba Heritage",
    "Oriki Abioye",
    "Family Tree"
  ],
  icons: {
    icon: "/assets/images/abioye logo.jpg"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ScrollObserver />
        <Navbar />
        <main className="page-container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
