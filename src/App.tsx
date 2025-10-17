import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import CartPanel from './components/CartPanel';

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/women" element={<CategoryPage category="women" />} />
            <Route path="/men" element={<CategoryPage category="men" />} />
            <Route path="/kids" element={<CategoryPage category="kids" />} />
            <Route path="/accessories" element={<CategoryPage category="accessories" />} />
            <Route path="/sale" element={<CategoryPage category="sale" />} />
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </main>
        <Footer />
        <CartPanel />
      </div>
    </Router>
  );
}

export default App;
