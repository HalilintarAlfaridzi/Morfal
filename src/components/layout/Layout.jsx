import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollToTop from "./ScrollToTop";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="relative overflow-hidden">{children}</main>
      <Footer />
    </div>
  );
}
