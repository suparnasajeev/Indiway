import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Nav"; // Adjust the import path based on your folder structure
import Footer from "./components/layout/Footer"; // Adjust the import path based on your folder structure
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import NorthPackage from "./pages/Packages/North/NorthPackage";
import SouthPackage from "./pages/Packages/South/SouthPackage";
import PackageView from "./pages/Packages/DetailPages/PackageView";
import SouthPackageView from "./pages/Packages/DetailPages/SouthPackageView";
import Booknow from "./components/common/Booknow";
import ScrollToTop from "./components/common/ScrollTop";


function App() {
  return (
    <BrowserRouter basename="/INDIWAY">
      <Navbar />

      {/* Main Content Area */}
      <main className="min-h-screen">

              <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/north" element={<NorthPackage />} />
          <Route path="/south" element={<SouthPackage />} />
          <Route path="/package-view/:id" element={<PackageView />} />
          <Route path="/south-package-view/:id" element={<SouthPackageView />} />
          <Route path="/booknow" element={<Booknow />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;