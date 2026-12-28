import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className=" bg-background">
      <div className="container m-auto min-h-screen bg-background  border-e border-e-outline border-l border-l-outline  ">
        <div className="w-full flex justify-center items-center bg-surface border-b-2 border-b-outline-variant">
          <Navbar onMenuClick={() => setMobileMenuOpen((v) => !v)} />
        </div>
        <div className="flex ">
          <div className=" hidden md:flex md:max-w-[256px] md:w-full shrink-0">
            <Sidebar />
          </div>

          <div
            className={`md:hidden fixed inset-0 z-50 ${
              mobileMenuOpen ? "" : "pointer-events-none"
            }`}
            aria-hidden={!mobileMenuOpen}
          >
            <div
              className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${
                mobileMenuOpen ? "opacity-100" : "opacity-0"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            />
            <div
              className={`absolute inset-y-0 left-0 w-70 max-w-[85vw] transition-transform duration-200 ${
                mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <Sidebar
                showClose
                onClose={() => setMobileMenuOpen(false)}
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </div>
          </div>

          <div className="w-full min-w-0  ">
            <Hero />
          </div>
        </div>
        <div className="w-full flex justify-center items-center bg-surface-container-lowest  border-t-2  border-outline-variant">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
