import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Workflow from './pages/Workflow';
import Features from './pages/Features';
import Technology from './pages/Technology';
import BusinessModel from './pages/BusinessModel';
import CaseStudies from './pages/CaseStudies';
import Investors from './pages/Investors';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
// Product pages
import HireWithUS from './pages/products/HireWithUS';
import TestifySecureTest from './pages/products/TestifySecureTest';
import TestifyLAC from './pages/products/TestifyLAC';
import QuizCom from './pages/products/QuizCom';
import XetaMockInterviews from './pages/products/XetaMockInterviews';

import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/hirewithus" element={<HireWithUS />} />
          <Route path="/products/testify-secure-test" element={<TestifySecureTest />} />
          <Route path="/products/testify-lac" element={<TestifyLAC />} />
          <Route path="/products/quizcom" element={<QuizCom />} />
          <Route path="/products/xeta-mock-interviews" element={<XetaMockInterviews />} />
          <Route path="/workflow" element={<Workflow />} />
          <Route path="/features" element={<Features />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/business-model" element={<BusinessModel />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          {/* Keep old route for backward compatibility */}
          <Route path="/mock-interviews" element={<XetaMockInterviews />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
