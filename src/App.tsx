import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TrustedBy from './components/TrustedBy';
import Blog from './components/Blog';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import RequestDemo from './components/RequestDemo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import BlogPage from './pages/BlogPage';
import CreateBlogPage from './pages/CreateBlogPage';
import LMS from './pages/lms';
import AIIntegrity from './pages/ai';
import NBA from './pages/nba';
import DSA from './pages/dsa';
import ELearning from './pages/elearning';
import ArticleDetail from './components/ArticleDetail';
import NewsPage from './pages/NewsPage';
import ArticlesPage from './pages/ArticlesPage';

function HomePage() {
  React.useEffect(() => {
    // Handle hash navigation when coming from other pages
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Scroll to top if no hash
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="bg-black">
      <Navigation />
      <Hero />
      <TrustedBy />
      <div id="about">
        <About />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="blog">
        <Blog />
      </div>
      <Portfolio />
      <div id="pricing">
        <Pricing />
      </div>
      <div id="request-demo">
        <RequestDemo />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/create-blog" element={<CreateBlogPage />} />
        <Route path="/lms" element={<LMS />} />
        <Route path="/ai-suite" element={<AIIntegrity />} />
        <Route path="/nba" element={<NBA />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/elearning" element={<ELearning />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
      </Routes>
    </Router>
  );
}

export default App;

