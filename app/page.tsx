import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Books from "@/components/Books";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="min-h-screen sm:px-4 sm:py-6">
      <div className="max-w-[900px] mx-auto bg-white sheet-frame selection:bg-[#24476b] selection:text-white">
        <Navbar />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_240px]">
          <main className="p-5 sm:p-7 space-y-7 bg-white min-w-0">
            <Hero />
            <Skills />
            <Books />
          </main>
          <Sidebar />
        </div>
        <Footer />
      </div>
    </div>
  );
}
