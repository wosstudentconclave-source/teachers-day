import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Videos from './pages/Videos';
import ContributingMembers from "./pages/ContributingMembers";

const App = () => (
  <Router>
    <Header />
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/members" element={<ContributingMembers />} />
      </Routes>
    </AnimatePresence>
    <Footer />
  </Router>
);

export default App;