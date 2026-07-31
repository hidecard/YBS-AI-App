import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import AppShowcase from "../components/AppShowcase";
import Community from "../components/Community";
import DownloadSection from "../components/DownloadSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <AppShowcase />
        <Community />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
}
