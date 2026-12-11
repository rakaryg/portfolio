import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import Books from "@/components/Books";

export default function Home() {
  return (
    <div id="top" className="min-h-screen sm:px-4 sm:py-6">
      <div className="max-w-[960px] mx-auto bg-white web2-shell sm:rounded-[6px] overflow-hidden selection:bg-[#2d72b8] selection:text-white">
        <Navbar />
        <main className="p-4 sm:p-5 space-y-5 bg-white">
          <Hero />
          <Skills />
          <Books />
        </main>
        <Footer />
      </div>
    </div>
  );
}
