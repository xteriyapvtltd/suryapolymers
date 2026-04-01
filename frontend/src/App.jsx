import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context & Components
import { ThemeProvider, useTheme } from './context/ThemeContext'; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ScrollIndicator from './components/ScrollIndicator';


// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';

/** * Layout Component: 
 * Idhu dhaan un site-oda overall design-ah control pannudhu.
 * 'Emerald Green' details-ah namba CSS-la and components-la fix pannidalaam.
 */
function Layout({ children }) {
  const { dark } = useTheme();

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen w-full transition-colors duration-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden selection:bg-emerald-500 selection:text-white">
        <ScrollIndicator />
        <Navbar />
        
        {/* Main Content Area */}
        <main className="relative z-10"> 
          {children}
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}