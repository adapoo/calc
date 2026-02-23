import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Fraværlator",
  description: "Den mest avanserte fraværskalkulatoren du finner"
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
