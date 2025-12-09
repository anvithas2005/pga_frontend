import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home sections
import Navigation from "./src/components/Navigation";
import Hero from "./src/components/Hero";
import About from "./src/components/About";
import Services from "./src/components/Services";
import Portfolio from "./src/components/Portfolio";
import Pricing from "./src/components/Pricing";
import Contact from "./src/components/Contact";
import Footer from "./src/components/Footer";

// Tools pages
import LMS from "./src/pages/lms";
import AIIntegrity from "./src/pages/ai";
import NBA from "./src/pages/nba";
import DSA from "./src/pages/dsa";
import ELearning from "./src/pages/elearning";

// Home Page layout
function Home() {
  return (
    <div className="bg-black">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lms" element={<LMS />} />
        <Route path="/ai-suite" element={<AIIntegrity />} />
        <Route path="/nba" element={<NBA />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/elearning" element={<ELearning />} />
      </Routes>
    </BrowserRouter>
  );
}
