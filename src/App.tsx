/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { InquiryProvider } from './context/InquiryContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SpecificationsPage } from './pages/SpecificationsPage';
import { SamplesPage } from './pages/SamplesPage';
import { AboutPage } from './pages/AboutPage';
import { ExportProcessPage } from './pages/ExportProcessPage';
import { ContactPage } from './pages/ContactPage';
import { InquiryPage } from './pages/InquiryPage';

export default function App() {
  return (
    <BrowserRouter>
      <InquiryProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/specifications" element={<SpecificationsPage />} />
            <Route path="/samples" element={<SamplesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/export-process" element={<ExportProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/inquiry" element={<InquiryPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </InquiryProvider>
    </BrowserRouter>
  );
}
