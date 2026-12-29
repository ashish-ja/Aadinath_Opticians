import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const metadata = {
  title: "Aadinath Opticians — Eyewear, Frames & Sunglasses | Kota",
  description:
    "Aadinath Opticians (1-N-22, Vigyan Nagar, Kota, Rajasthan). Shop eyeglasses & frames for Men, Women, and Children in Cat Eye, Round, Metal, and Plastic styles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <StoreProvider>
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
