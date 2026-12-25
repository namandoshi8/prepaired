import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import BackgroundFX from "@/components/BackgroundFX";

// Shared chrome for the main site (not used by /concepts).
export default function SiteLayout({ children }) {
  return (
    <>
      <BackgroundFX />
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
