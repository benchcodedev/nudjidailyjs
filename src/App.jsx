import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HowToUsePage } from './pages/HowToUsePage';
import { LifestylePage } from './pages/LifestylePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { TermsPage } from './pages/TermsPage';

function LegacyProductRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/products/${slug}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-to-use" element={<HowToUsePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/lifestyle" element={<LifestylePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:slug" element={<ResourceDetailPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* Legacy Indonesian Route Redirects */}
            <Route path="/tentang" element={<Navigate to="/about" replace />} />
            <Route path="/cara-pakai" element={<Navigate to="/how-to-use" replace />} />
            <Route path="/produk" element={<Navigate to="/products" replace />} />
            <Route path="/produk/mix-rasa" element={<Navigate to="/products/mix-pack" replace />} />
            <Route path="/produk/:slug" element={<LegacyProductRedirect />} />
            <Route path="/kisah" element={<Navigate to="/lifestyle" replace />} />
            <Route path="/ulasan" element={<Navigate to="/reviews" replace />} />
            <Route path="/kontak" element={<Navigate to="/contact" replace />} />
            <Route path="/kebijakan-privasi" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/syarat-ketentuan" element={<Navigate to="/terms" replace />} />

            {/* Branded 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </StoreProvider>
    </BrowserRouter>
  );
}
